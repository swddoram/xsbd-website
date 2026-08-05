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
export const PORTFOLIO_REPO_URL = 'https://github.com/swddoram/TEST';
// ═══════════════════════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════════════════════
// 🎬 YAML 파싱 및 이미지/영상 처리
// ═══════════════════════════════════════════════════════════════════════════

interface FrontMatter {
  title?: string;
  description?: string;
  thumbnail?: string;
  video?: string;
  date?: string;
}

/**
 * YAML 프론트매터 파싱
 * ---
 * title: "..."
 * video: "https://..."
 * thumbnail: "./images/..."
 * ---
 */
function parseFrontMatter(content: string): FrontMatter {
  const frontMatterRegex = /^---\n([\s\S]*?)\n---/;
  const match = content.match(frontMatterRegex);

  if (!match) return {};

  const yaml = match[1];
  const meta: FrontMatter = {};

  const titleMatch = yaml.match(/title:\s*"([^"]*)"/);
  if (titleMatch) meta.title = titleMatch[1];

  const descMatch = yaml.match(/description:\s*"([^"]*)"/);
  if (descMatch) meta.description = descMatch[1];

  const thumbnailMatch = yaml.match(/thumbnail:\s*"([^"]*)"/);
  if (thumbnailMatch) meta.thumbnail = thumbnailMatch[1];

  const videoMatch = yaml.match(/video:\s*"([^"]*)"/);
  if (videoMatch) meta.video = videoMatch[1];

  const dateMatch = yaml.match(/date:\s*"([^"]*)"/);
  if (dateMatch) meta.date = dateMatch[1];

  return meta;
}

/**
 * YouTube URL에서 영상 ID 추출
 * https://www.youtube.com/watch?v=ID → ID
 * https://youtu.be/ID → ID
 */
function extractYouTubeId(url: string): string | null {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/,
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }

  return null;
}

/**
 * YouTube URL을 임베드 형식으로 변환
 * https://www.youtube.com/watch?v=ID → https://www.youtube.com/embed/ID
 */
function convertToEmbedUrl(videoUrl: string): string | null {
  const youtubeId = extractYouTubeId(videoUrl);
  if (!youtubeId) return null;

  return `https://www.youtube.com/embed/${youtubeId}`;
}

/**
 * YouTube ID에서 썸네일 URL 생성
 * (카드에 표시할 미리보기 이미지)
 */
function getYouTubeThumbnail(videoUrl: string): string | null {
  const youtubeId = extractYouTubeId(videoUrl);
  if (!youtubeId) return null;

  return `https://img.youtube.com/vi/${youtubeId}/0.jpg`;
}

/**
 * 상대 경로를 절대 GitHub 경로로 변환
 * ./images/photo.png → https://raw.githubusercontent.com/.../images/photo.png
 */
function convertToGitHubUrl(relativePath: string, username: string, repoName: string): string {
  if (!relativePath) return '';

  // 이미 절대 경로면 그대로 반환
  if (relativePath.startsWith('http://') || relativePath.startsWith('https://')) {
    return relativePath;
  }

  // 상대 경로면 GitHub 절대 경로로 변환
  const cleanPath = relativePath.replace(/^\.\//, '');
  return `https://raw.githubusercontent.com/${username}/${repoName}/main/${cleanPath}`;
}

/**
 * 우선순위에 따라 카드에 표시할 이미지 선택
 * 1. 영상 있으면 → YouTube 썸네일
 * 2. 사진 있으면 → 사진
 * 3. 둘 다 없으면 → null (기본 배경)
 */
function getImageUrl(
  meta: FrontMatter,
  username: string,
  repoName: string
): string | null {
  // 1. 영상 우선 (썸네일로 표시)
  if (meta.video) {
    const youtubeThumbnail = getYouTubeThumbnail(meta.video);
    if (youtubeThumbnail) return youtubeThumbnail;
  }

  // 2. 사진
  if (meta.thumbnail) {
    return convertToGitHubUrl(meta.thumbnail, username, repoName);
  }

  // 3. 없음
  return null;
}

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
  created_at: string;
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
  createdAt: string;
  stars: number;
  image: string | null;        // ← 이 줄 추가!
  videoEmbed: string | null;   // ← 이 줄 추가!
}

interface PortfolioCard {
  id: string;
  title: string;
  description: string;
  date: string;
  image: string | null;
  filePath: string;
  repositoryUrl: string;
  videoEmbed?: string | null;  // ← 이 줄 추가!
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
 * GitHub 리포 URL에서 owner/repo 추출
 * https://github.com/swddoram/portfolio → { owner: 'swddoram', repo: 'portfolio' }
 */
function parseRepoUrl(url: string): { owner: string; repo: string } {
  const match = url.match(/github\.com\/([^\/]+)\/([^\/]+)/);
  if (!match) throw new Error('Invalid GitHub URL');
  return { owner: match[1], repo: match[2] };
}


/**
 * GitHub API에서 리포지토리 목록 가져오기
 * @param username GitHub 계정명 (예: 'github', 'swddoram')
 */
async function fetchRepositories(username: string): Promise<Repository[]> {
  try {
    const response = await fetch(
      `https://api.github.com/users/${username}/repos?type=public&per_page=50`,
      {
        headers: {
          Accept: 'application/vnd.github.v3+json',
          Authorization: `token ${process.env.GITHUB_TOKEN}`,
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
 * 리포지토리 내 MD 파일 목록 조회
 */
async function fetchPortfolioMarkdownFiles(
  owner: string,
  repo: string
): Promise<string[]> {
  try {
    const response = await fetch(
      `https://api.github.com/repos/${owner}/${repo}/contents`,
      {
        headers: {
          Accept: 'application/vnd.github.v3+json',
          Authorization: `token ${process.env.GITHUB_TOKEN}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status}`);
    }

    const files: any[] = await response.json();
    return files
      .filter((file) => file.name.endsWith('.md') && file.name !== 'README.md')
      .map((file) => file.name);
  } catch (error) {
    console.error('[Portfolio] Failed to fetch markdown files:', error);
    throw error;
  }
}

/**
 * MD 파일 raw 콘텐츠 조회
 */

/**
 * MD 파일 raw 콘텐츠 조회
 */
async function fetchMarkdownContent(
  owner: string,
  repo: string,
  fileName: string
): Promise<string> {
  try {
    const response = await fetch(
      `https://raw.githubusercontent.com/${owner}/${repo}/main/${fileName}`,
      {
        headers: {
          Accept: 'application/vnd.github.v3.raw',
        },
      }
    );

    if (!response.ok) {
      return ''; // 파일이 없으면 빈 문자열
    }

    return response.text();
  } catch (error) {
    console.error(`[Portfolio] Failed to fetch ${fileName}:`, error);
    return '';
  }
}

/**
 * 포트폴리오 카드 생성
 */
export async function fetchPortfolioCards(
  repoUrl: string
): Promise<PortfolioCard[]> {
  try {
    console.log(`[Portfolio] Fetching portfolio from: ${repoUrl}`);

    const { owner, repo } = parseRepoUrl(repoUrl);
    const mdFiles = await fetchPortfolioMarkdownFiles(owner, repo);
    console.log(`[Portfolio] Found ${mdFiles.length} portfolio files`);

    const cards = await Promise.all(
      mdFiles.map(async (fileName) => {
        const content = await fetchMarkdownContent(owner, repo, fileName);
        const meta = parseFrontMatter(content);

        return {
          id: fileName.replace('.md', ''),
          title: meta.title || fileName,
          description: meta.description || extractPreview(content),
          date: meta.date || new Date().toISOString().split('T')[0],
          image: meta.thumbnail
            ? convertToGitHubUrl(meta.thumbnail, owner, repo)
            : null,
          filePath: fileName,
          repositoryUrl: repoUrl,
          videoEmbed: meta.video ? convertToEmbedUrl(meta.video) : null,  // ← 이 줄 추가!

        } as PortfolioCard;
      })
    );

    console.log(`[Portfolio] Successfully created ${cards.length} portfolio cards`);
    return cards;
  } catch (error) {
    console.error('[Portfolio] Failed to fetch portfolio cards:', error);
    throw error;
  }
}

/**
 * 단일 포트폴리오 MD 상세 조회
 */
export async function fetchPortfolioDetail(
  repoUrl: string,
  fileName: string
): Promise<string> {
  try {
    const { owner, repo } = parseRepoUrl(repoUrl);
    let content = await fetchMarkdownContent(owner, repo, fileName);

    // YAML 프론트매터 제거
    content = content.replace(/^---[\s\S]*?---\n/, '');

    return content;
  } catch (error) {
    console.error('[Portfolio] Failed to fetch portfolio detail:', error);
    return '';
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

  // YAML 프론트매터 제거
  let content = readmeContent.replace(/^---[\s\S]*?---\n/, '');

  // 마크다운 문법 제거 (첫 줄)
  const cleanContent = content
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
    createdAt: new Date(repo.created_at).toISOString().split('T')[0],
    stars: repo.stargazers_count,
    image: null,
    videoEmbed: null,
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

        // YAML 파싱
        const meta = parseFrontMatter(readmeContent);

        // 미리보기 추출
        card.readmePreview = extractPreview(readmeContent);

        // 이미지 (우선순위: 영상 썸네일 > 사진 > null)
        card.image = getImageUrl(meta, GITHUB_USERNAME, repo.name);

        // 영상 임베드 URL
        if (meta.video) {
          card.videoEmbed = convertToEmbedUrl(meta.video);
        }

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