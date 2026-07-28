// Test Page - GitHub 프로젝트 크롤링
// 임원진의 GitHub 리포지토리를 크롤링하여 카드 형태로 표시

import { useEffect, useState } from 'react';
import { trpc } from '@/lib/trpc';
import Layout from '@/components/Layout';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Spinner } from '@/components/ui/spinner';
import ReactMarkdown from 'react-markdown';

interface ProjectCard {
  id: number;
  name: string;
  description: string;
  repositoryUrl: string;
  readmePreview: string;
  lastUpdated: string;
  stars: number;
}

export default function Test() {
  const [projects, setProjects] = useState<ProjectCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState<ProjectCard | null>(null);
  const [readmeContent, setReadmeContent] = useState('');
  const [readmeLoading, setReadmeLoading] = useState(false);

  // GitHub 프로젝트 목록 조회
  const { data: projectsData } = trpc.github.getProjects.useQuery();

  // 프로젝트 세부 정보 조회 (README.md)
  const { data: detailData } = trpc.github.getProjectDetail.useQuery(
    {
      repoName: selectedProject?.name || '',
    },
    {
      enabled: !!selectedProject,
    }
  );

  // 프로젝트 목록 로드
  useEffect(() => {
    if (projectsData?.data) {
      setProjects(projectsData.data);
      setLoading(false);
    }
  }, [projectsData]);

  // README 내용 업데이트
  useEffect(() => {
    if (selectedProject && detailData?.data) {
      setReadmeContent(detailData.data);
      setReadmeLoading(false);
    }
  }, [detailData, selectedProject]);

  // 프로젝트 카드 클릭 핸들러
  const handleCardClick = (project: ProjectCard) => {
    setSelectedProject(project);
    setReadmeLoading(true);
    setReadmeContent('');
  };

  return (
    <Layout>
      {/* 헤더 섹션 */}
      <section className="container py-12">
        <div className="mb-8">
          <h1
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: '2rem',
              color: 'oklch(0.92 0.01 264)',
              marginBottom: '0.5rem',
            }}
          >
            GitHub 프로젝트 크롤링 테스트
          </h1>
          <p style={{ color: 'oklch(0.65 0.02 264)' }}>
            GitHub 공식 계정의 Public 리포지토리를 실시간으로 크롤링합니다.
          </p>
        </div>

        {/* 로딩 상태 */}
        {loading ? (
          <div className="flex items-center justify-center min-h-96">
            <Spinner />
          </div>
        ) : (
          <>
            {/* 통계 */}
            <div className="mb-8 p-4 rounded" style={{ background: 'oklch(0.14 0.012 264)' }}>
              <p style={{ color: 'oklch(0.65 0.02 264)' }}>
                총 <span style={{ color: 'oklch(0.60 0.20 264)', fontWeight: 'bold' }}>
                  {projects.length}
                </span>개의 프로젝트가 로드되었습니다.
              </p>
            </div>

            {/* 카드 그리드 */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <div
                  key={project.id}
                  onClick={() => handleCardClick(project)}
                  className="xsbd-card rounded-lg p-6 cursor-pointer transition-all hover:shadow-lg"
                  style={{
                    border: '1px solid oklch(1 0 0 / 8%)',
                    background: 'oklch(0.16 0.012 264)',
                  }}
                >
                  {/* 리포지토리 이름 */}
                  <h3
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontWeight: 700,
                      fontSize: '1.125rem',
                      color: 'oklch(0.92 0.01 264)',
                      marginBottom: '0.5rem',
                      wordBreak: 'break-word',
                    }}
                  >
                    {project.name}
                  </h3>

                  {/* 설명 */}
                  <p
                    style={{
                      color: 'oklch(0.65 0.02 264)',
                      fontSize: '0.875rem',
                      marginBottom: '1rem',
                      lineHeight: 1.5,
                      minHeight: '2.5em',
                    }}
                  >
                    {project.description || '설명 없음'}
                  </p>

                  {/* README 미리보기 */}
                  <div
                    style={{
                      background: 'oklch(0.10 0.01 264)',
                      padding: '0.75rem',
                      borderRadius: '0.375rem',
                      marginBottom: '1rem',
                      borderLeft: '3px solid oklch(0.45 0.22 264)',
                    }}
                  >
                    <p style={{ color: 'oklch(0.55 0.02 264)', fontSize: '0.75rem' }}>
                      README 미리보기
                    </p>
                    <p
                      style={{
                        color: 'oklch(0.75 0.01 264)',
                        fontSize: '0.875rem',
                        marginTop: '0.25rem',
                        fontFamily: "'JetBrains Mono', monospace",
                      }}
                    >
                      {project.readmePreview || '(미리보기 없음)'}
                    </p>
                  </div>

                  {/* 메타정보 */}
                  <div className="flex justify-between items-center text-xs">
                    <span style={{ color: 'oklch(0.55 0.02 264)' }}>
                      📅 {project.lastUpdated}
                    </span>
                    <span style={{ color: 'oklch(0.60 0.20 264)' }}>
                      ⭐ {project.stars}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* 빈 상태 */}
            {projects.length === 0 && (
              <div
                className="flex flex-col items-center justify-center min-h-96"
                style={{ color: 'oklch(0.55 0.02 264)' }}
              >
                <p style={{ fontSize: '1.125rem', marginBottom: '0.5rem' }}>
                  프로젝트가 없습니다.
                </p>
                <p style={{ fontSize: '0.875rem' }}>
                  GitHub에서 리포지토리를 확인해주세요.
                </p>
              </div>
            )}
          </>
        )}
      </section>

      {/* 상세 정보 모달 */}
      <Dialog open={!!selectedProject} onOpenChange={(open) => !open && setSelectedProject(null)}>
        <DialogContent
          style={{
            background: 'oklch(0.16 0.012 264)',
            border: '1px solid oklch(1 0 0 / 8%)',
            maxHeight: '80vh',
          }}
        >
          {selectedProject && (
            <>
              <DialogHeader>
                <DialogTitle
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    color: 'oklch(0.92 0.01 264)',
                  }}
                >
                  {selectedProject.name}
                </DialogTitle>
              </DialogHeader>

              {/* 모달 내용 */}
              <div
                className="overflow-y-auto"
                style={{
                  maxHeight: 'calc(80vh - 120px)',
                  color: 'oklch(0.75 0.01 264)',
                }}
              >
                {readmeLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <Spinner />
                  </div>
                ) : readmeContent ? (
                  <div
                    style={{
                      fontSize: '0.875rem',
                      lineHeight: 1.6,
                    }}
                  >
                    <ReactMarkdown
                      components={{
                        h1: ({ node, ...props }) => (
                          <h1
                            style={{
                              fontSize: '1.5rem',
                              fontWeight: 'bold',
                              marginTop: '1rem',
                              marginBottom: '0.5rem',
                              color: 'oklch(0.92 0.01 264)',
                            }}
                            {...props}
                          />
                        ),
                        h2: ({ node, ...props }) => (
                          <h2
                            style={{
                              fontSize: '1.25rem',
                              fontWeight: 'bold',
                              marginTop: '0.75rem',
                              marginBottom: '0.375rem',
                              color: 'oklch(0.85 0.01 264)',
                            }}
                            {...props}
                          />
                        ),
                        p: ({ node, ...props }) => (
                          <p style={{ marginBottom: '0.75rem' }} {...props} />
                        ),
                        a: ({ node, ...props }) => (
                          <a
                            style={{ color: 'oklch(0.60 0.20 264)', textDecoration: 'underline' }}
                            {...props}
                          />
                        ),
                        code: ({ node, ...props }) => (
                          <code
                            style={{
                              background: 'oklch(0.10 0.01 264)',
                              padding: '0.125rem 0.375rem',
                              borderRadius: '0.25rem',
                              fontFamily: "'JetBrains Mono', monospace",
                              color: 'oklch(0.75 0.20 264)',
                            }}
                            {...props}
                          />
                        ),
                        ul: ({ node, ...props }) => (
                          <ul style={{ marginLeft: '1rem', marginBottom: '0.75rem' }} {...props} />
                        ),
                        li: ({ node, ...props }) => (
                          <li style={{ marginBottom: '0.25rem' }} {...props} />
                        ),
                      }}
                    >
                      {readmeContent}
                    </ReactMarkdown>
                  </div>
                ) : (
                  <p style={{ color: 'oklch(0.55 0.02 264)' }}>README 내용이 없습니다.</p>
                )}
              </div>

              {/* 링크 버튼 */}
              <div style={{ marginTop: '1rem', borderTop: '1px solid oklch(1 0 0 / 8%)', paddingTop: '1rem' }}>
                <a
                  href={selectedProject.repositoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-4 py-2 rounded font-semibold"
                  style={{
                    background: 'oklch(0.45 0.22 264)',
                    color: 'white',
                    textDecoration: 'none',
                    transition: 'all 160ms cubic-bezier(0.23, 1, 0.32, 1)',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = 'oklch(0.60 0.20 264)')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'oklch(0.45 0.22 264)')}
                >
                  GitHub에서 보기→
                </a>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </Layout>
  );
}