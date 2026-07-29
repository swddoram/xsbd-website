import { useEffect, useState } from 'react';
import { trpc } from '@/lib/trpc';
import Layout from '@/components/Layout';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Spinner } from '@/components/ui/spinner';
import ReactMarkdown from 'react-markdown';

export default function Test() {
    const [projects, setProjects] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedProject, setSelectedProject] = useState<any>(null);
    const [sortBy, setSortBy] = useState<string>('pushed');
    const [readmeContent, setReadmeContent] = useState('');
    const [readmeLoading, setReadmeLoading] = useState(false);

    const [sortOpen, setSortOpen] = useState(false);

    const { data: projectsData, refetch } = trpc.github.getProjects.useQuery();



    const { data: detailData } = trpc.github.getProjectDetail.useQuery(
        {
            repoName: selectedProject?.name || '',
        },
        {
            enabled: !!selectedProject,
        }
    );

    useEffect(() => {
        if (projectsData?.data) {
            setProjects(projectsData.data);
            setLoading(false);
        }
    }, [projectsData]);

    useEffect(() => {
        if (selectedProject && detailData) {
            setReadmeContent(detailData.data || '');
            setReadmeLoading(false);
        }
    }, [detailData, selectedProject]);

    const handleCardClick = (project: any) => {
        setSelectedProject(project);
        setReadmeLoading(true);
        setReadmeContent('');
    };

    // 정렬 로직
    const sortedProjects = [...projects].sort((a, b) => {
        if (sortBy === 'pushed') {
            // 최신 패치순 (내림차순)
            return new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime();
        }
        if (sortBy === 'stars') {
            // 별 많은 순 (내림차순)
            return b.stars - a.stars;
        }
        if (sortBy === 'created') {
            // 생성 날짜 오래된 순 (오름차순)
            return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        }
        return 0;
    });

    return (
        <Layout>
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
                        GitHub의 Public 리포지토리를 실시간으로 크롤링합니다.
                    </p>
                </div>

                {loading ? (
                    <div className="flex items-center justify-center min-h-96">
                        <Spinner />
                    </div>
                ) : (
                    <>

                        {/* 정렬 드롭다운 버튼 */}
                        <div className="mb-8" style={{ position: 'relative', display: 'inline-block', float: 'right' }}>
                            <button
                                onClick={() => setSortOpen(!sortOpen)}
                                className="px-4 py-2 rounded text-sm font-medium transition-all"
                                style={{
                                    background: 'oklch(0.45 0.22 264)',
                                    color: 'oklch(0.92 0.01 264)',
                                    border: '1px solid oklch(1 0 0 / 8%)',
                                    minWidth: '120px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    gap: '0.5rem',
                                }}
                            >
                                <span>
                                    {sortBy === 'pushed' && '📅 패치순'}
                                    {sortBy === 'stars' && '⭐ 인기순'}
                                    {sortBy === 'created' && '🕐 등록순'}
                                </span>
                                <span>▼</span>
                            </button>

                            {/* 드롭다운 메뉴 */}
                            {sortOpen && (
                                <div
                                    style={{
                                        position: 'absolute',
                                        top: 'calc(100% + 0.5rem)',
                                        left: 0,
                                        background: 'oklch(0.16 0.012 264)',
                                        border: '1px solid oklch(1 0 0 / 8%)',
                                        borderRadius: '0.375rem',
                                        overflow: 'hidden',
                                        zIndex: 10,
                                        minWidth: '120px',
                                    }}
                                >
                                    <button
                                        onClick={() => {
                                            setSortBy('pushed');
                                            setSortOpen(false);
                                        }}
                                        style={{
                                            display: 'block',
                                            width: '100%',
                                            padding: '0.5rem 1rem',
                                            textAlign: 'left',
                                            background: sortBy === 'pushed' ? 'oklch(0.45 0.22 264)' : 'transparent',
                                            color: 'oklch(0.92 0.01 264)',
                                            border: 'none',
                                            cursor: 'pointer',
                                            fontSize: '0.875rem',
                                        }}
                                        onMouseEnter={(e) => sortBy !== 'pushed' && (e.currentTarget.style.background = 'oklch(0.24 0.015 264)')}
                                        onMouseLeave={(e) => (e.currentTarget.style.background = sortBy === 'pushed' ? 'oklch(0.45 0.22 264)' : 'transparent')}
                                    >
                                        📅 패치순
                                    </button>
                                    <button
                                        onClick={() => {
                                            setSortBy('stars');
                                            setSortOpen(false);
                                        }}
                                        style={{
                                            display: 'block',
                                            width: '100%',
                                            padding: '0.5rem 1rem',
                                            textAlign: 'left',
                                            background: sortBy === 'stars' ? 'oklch(0.45 0.22 264)' : 'transparent',
                                            color: 'oklch(0.92 0.01 264)',
                                            borderTop: '1px solid oklch(1 0 0 / 8%)',
                                            border: 'none',
                                            cursor: 'pointer',
                                            fontSize: '0.875rem',
                                        }}
                                        onMouseEnter={(e) => sortBy !== 'stars' && (e.currentTarget.style.background = 'oklch(0.24 0.015 264)')}
                                        onMouseLeave={(e) => (e.currentTarget.style.background = sortBy === 'stars' ? 'oklch(0.45 0.22 264)' : 'transparent')}
                                    >
                                        ⭐ 인기순
                                    </button>
                                    <button
                                        onClick={() => {
                                            setSortBy('created');
                                            setSortOpen(false);
                                        }}
                                        style={{
                                            display: 'block',
                                            width: '100%',
                                            padding: '0.5rem 1rem',
                                            textAlign: 'left',
                                            background: sortBy === 'created' ? 'oklch(0.45 0.22 264)' : 'transparent',
                                            color: 'oklch(0.92 0.01 264)',
                                            borderTop: '1px solid oklch(1 0 0 / 8%)',
                                            border: 'none',
                                            cursor: 'pointer',
                                            fontSize: '0.875rem',
                                        }}
                                        onMouseEnter={(e) => sortBy !== 'created' && (e.currentTarget.style.background = 'oklch(0.24 0.015 264)')}
                                        onMouseLeave={(e) => (e.currentTarget.style.background = sortBy === 'created' ? 'oklch(0.45 0.22 264)' : 'transparent')}
                                    >
                                        🕐 등록순
                                    </button>
                                </div>
                            )}
                        </div>


                        <div className="mb-8 p-4 rounded" style={{ background: 'oklch(0.14 0.012 264)' }}>
                            <p style={{ color: 'oklch(0.65 0.02 264)' }}>
                                총 <span style={{ color: 'oklch(0.60 0.20 264)', fontWeight: 'bold' }}>
                                    {projects.length}
                                </span>개의 프로젝트가 로드되었습니다.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {sortedProjects.map((project) => (
                                <div
                                    key={project.id}
                                    onClick={() => handleCardClick(project)}
                                    className="xsbd-card rounded-lg overflow-hidden cursor-pointer transition-all hover:shadow-lg"
                                    style={{
                                        border: '1px solid oklch(1 0 0 / 8%)',
                                        background: 'oklch(0.16 0.012 264)',
                                    }}
                                >
                                    <div
                                        style={{
                                            height: '200px',
                                            background: project.image
                                                ? `url('${project.image}') center/cover no-repeat`
                                                : 'linear-gradient(135deg, oklch(0.45 0.22 264), oklch(0.30 0.15 264))',
                                            backgroundSize: 'cover',
                                            backgroundPosition: 'center',
                                        }}
                                    />

                                    <div style={{ padding: '1.5rem' }}>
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

                                        <div className="flex justify-between items-center text-xs">
                                            <span style={{ color: 'oklch(0.55 0.02 264)' }}>
                                                🕐 {project.createdAt}
                                            </span>
                                            <span style={{ color: 'oklch(0.55 0.02 264)' }}>
                                                📅 {project.lastUpdated}
                                            </span>
                                            <span style={{ color: 'oklch(0.60 0.20 264)' }}>
                                                ⭐ {project.stars}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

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

                            {selectedProject.videoEmbed && (
                                <div style={{ marginBottom: '1.5rem' }}>
                                    <iframe
                                        width="100%"
                                        height="315"
                                        src={selectedProject.videoEmbed}
                                        title={selectedProject.name}
                                        frameBorder="0"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                        style={{ borderRadius: '0.375rem' }}
                                    />
                                </div>
                            )}

                            <div
                                className="overflow-y-auto"
                                style={{
                                    maxHeight: 'calc(80vh - 400px)',
                                    color: 'oklch(0.75 0.01 264)',
                                }}
                            >
                                {readmeLoading ? (
                                    <div className="flex items-center justify-center py-8">
                                        <Spinner />
                                    </div>
                                ) : readmeContent ? (
                                    <div style={{ fontSize: '0.875rem', lineHeight: 1.6 }}>
                                        <ReactMarkdown
                                            components={{
                                                h1: ({ node, ...props }: any) => (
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
                                                h2: ({ node, ...props }: any) => (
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
                                                p: ({ node, ...props }: any) => (
                                                    <p style={{ marginBottom: '0.75rem' }} {...props} />
                                                ),
                                                a: ({ node, ...props }: any) => (
                                                    <a
                                                        style={{ color: 'oklch(0.60 0.20 264)', textDecoration: 'underline' }}
                                                        {...props}
                                                    />
                                                ),
                                                code: ({ node, ...props }: any) => (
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
                                                ul: ({ node, ...props }: any) => (
                                                    <ul style={{ marginLeft: '1rem', marginBottom: '0.75rem' }} {...props} />
                                                ),
                                                li: ({ node, ...props }: any) => (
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