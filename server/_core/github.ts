/**
 * GitHub 저장소 크롤링 모듈
 * GitHub API를 사용하여 Public 리포지토리를 크롤링하고 메타정보를 추출합니다.
 */

// ═══════════════════════════════════════════════════════════════════════════
// 🔧 필터링 설정 (쉽게 수정 가능)
// ═══════════════════════════════════════════════════════════════════════════
// 
// 방법 1 + 필터링 구현
// 현재는 특정 패턴의 리포지토리만 크롤링하도록 설정
// 나중에 모든 Public 리포지토리를 크롤링하려면 아래 설정만 변경하면 됨
//
// 수정 방법:
// 1. 특정 패턴(현재): ENABLE_REPO_FILTER = true, REPO_FILTER_PATTERN = 'xsbd-'
// 2. 모든 Public 리포지토리: ENABLE_REPO_FILTER = false
// 3. 다른 패턴 사용: REPO_FILTER_PATTERN = '원하는패턴-'
//
const GITHUB_USERNAME = 'swddoram';       // ← 대상 관리자 계정명 
const ENABLE_REPO_FILTER = false;          // 필터링 활성화 여부 (true/false)
const REPO_FILTER_PATTERN = 'xsbd-';      // 필터링할 리포지토리 이름 패턴
// ═══════════════════════════════════════════════════════════════════════════

interface Repository {
  id: number;
  name: string;
  description: string;
  url: string;
  html_url: string;
  owner: {
    login: string;
  };
  pushed_at: string;
  stargazers_count: number;
  archived: boolean
}

interface ProjectCard {
  id: number;
  name: string;
  description: string;
  repositoryUrl: string;
  readmePreview: string; // README.md 앞 10글자
  lastUpdated: string;
  stars: number;
}

/**
 * 리포지토리 목록 필터링
 * ENABLE_REPO_FILTER가 true면 패턴에 맞는 리포지토리만 반환
 * false면 모든 리포지토리 반환
 */
function filterRepositories(repos: Repository[]): Repository[] {
  if (!ENABLE_REPO_FILTER) {
    // 필터링 비활성화: 모든 Public 리포지토리 반환 (보관 처리된 것 제외)
    return repos.filter(r => !r.archived);
  }

  // 필터링 활성화: 패턴 매칭
  return repos.filter(r => 
    r.name.startsWith(REPO_FILTER_PATTERN) &&
    !r.archived
  );
}

/**
 * GitHub API에서 리포지토리 목록 가져오기
 * @param username GitHub 계정명 (예: 'github', 'swddoram')
 */
async function fetchRepositories(username: string): Promise<Repository[]> {
  try {
    const response = await fetch(
      `https://api.github.com/users/${username}/repos?type=public&per_page=100`,
      {
        headers: {
          Accept: 'application/vnd.github.v3+json',
        },
      }
    );

    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status}`);
    }

    const repos: Repository[] = await response.json();
    return filterRepositories(repos);
  } catch (error) {
    console.error('[GitHub] Failed to fetch repositories:', error);
    throw error;
  }
}

/**
 * README.md 파일 내용 가져오기
 * @param username GitHub 계정명
 * @param repoName 리포지토리 이름
 */
async function fetchReadme(username: string, repoName: string): Promise<string> {
  try {
    const response = await fetch(
      `https://raw.githubusercontent.com/${username}/${repoName}/main/README.md`,
      {
        headers: {
          Accept: 'application/vnd.github.v3.raw',
        },
      }
    );

    if (!response.ok) {
      // main 브랜치가 없으면 master 시도
      const masterResponse = await fetch(
        `https://raw.githubusercontent.com/${username}/${repoName}/master/README.md`,
        {
          headers: {
            Accept: 'application/vnd.github.v3.raw',
          },
        }
      );
      
      if (!masterResponse.ok) {
        return ''; // README가 없으면 빈 문자열 반환
      }
      
      return masterResponse.text();
    }

    return response.text();
  } catch (error) {
    console.error(`[GitHub] Failed to fetch README for ${username}/${repoName}:`, error);
    return '';
  }
}

/**
 * README.md에서 앞 10글자 추출
 * 추후에 더 정교한 메타정보 파싱으로 변경 가능
 */
function extractPreview(readmeContent: string): string {
  if (!readmeContent) return '설명 없음';
  
  // 마크다운 문법 제거 (첫 줄)
  const cleanContent = readmeContent
    .split('\n')[0] // 첫 줄만 가져오기
    .replace(/^#+\s*/g, '') // # 제거
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // [text](url) → text
    .replace(/[*_`]/g, '') // 이탤릭, 볼드, 코드 마크다운 제거
    .trim();

  // 앞 10글자만
  return cleanContent.substring(0, 10) || '설명 없음';
}

/**
 * 리포지토리를 ProjectCard로 변환
 */
function repositoryToCard(repo: Repository): ProjectCard {
  return {
    id: repo.id,
    name: repo.name,
    description: repo.description || '설명 없음',
    repositoryUrl: repo.html_url,
    readmePreview: '', // 나중에 채워짐
    lastUpdated: new Date(repo.pushed_at).toISOString().split('T')[0],
    stars: repo.stargazers_count,
  };
}

/**
 * 메인 함수: GitHub의 리포지토리들을 크롤링해서 ProjectCard 배열 반환
 * @param username GitHub 계정명 (기본값: 'github')
 */
export async function fetchProjects(): Promise<ProjectCard[]> {
  try {
    console.log(`[GitHub] Fetching repositories for user: ${GITHUB_USERNAME}`);
    
    // 1. 리포지토리 목록 가져오기
    const repos = await fetchRepositories(GITHUB_USERNAME);
    console.log(`[GitHub] Found ${repos.length} repositories`);

    // 2. 각 리포지토리를 ProjectCard로 변환
    const cards = await Promise.all(
      repos.map(async (repo) => {
        const card = repositoryToCard(repo);
        
        // 3. README.md 가져오기 및 미리보기 추출
        const readmeContent = await fetchReadme(GITHUB_USERNAME, repo.name);
        card.readmePreview = extractPreview(readmeContent);
        
        return card;
      })
    );

    console.log(`[GitHub] Successfully processed ${cards.length} projects`);
    return cards;
  } catch (error) {
    console.error('[GitHub] Failed to fetch projects:', error);
    throw error;
  }
}

/**
 * 단일 리포지토리의 README.md 전체 내용 가져오기 (모달용)
 * @param username GitHub 계정명
 * @param repoName 리포지토리 이름
 */
export async function fetchProjectDetail(
  repoName: string
): Promise<string> {
  try {
    let content = await fetchReadme(GITHUB_USERNAME, repoName);

    // YAML 프론트매터 제거 (--- 사이의 내용)
    content = content.replace(/^---[\s\S]*?---\n/, '');

    return content;
  } catch (error) {
    console.error(`[GitHub] Failed to fetch project detail:`, error);
    return '';
  }
}