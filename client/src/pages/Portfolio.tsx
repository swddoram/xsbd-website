// import { useState } from 'react';
// import Layout from '../components/Layout';
// import { trpc } from '../lib/trpc';

// interface PortfolioCard {
//   id: string;
//   title: string;
//   description: string;
//   date: string;
//   image: string | null;
//   filePath: string;
//   repositoryUrl: string;
// }

// export default function Portfolio() {
//   const [selectedPortfolio, setSelectedPortfolio] = useState<PortfolioCard | null>(null);
//   const [portfolioContent, setPortfolioContent] = useState('');
//   const [contentLoading, setContentLoading] = useState(false);
//   const [imageLoadError, setImageLoadError] = useState<Set<string>>(new Set());

//   // 포트폴리오 카드 조회
//   const { data: portfolioData, isLoading } = trpc.portfolio.getCards.useQuery();
//   const cards = portfolioData?.data || [];

//   // 포트폴리오 상세 조회
//   const detailQuery = trpc.portfolio.getDetail.useQuery(
//     { fileName: selectedPortfolio?.filePath || '' },
//     { enabled: !!selectedPortfolio }
//   );

//   const handleCardClick = async (portfolio: PortfolioCard) => {
//     setSelectedPortfolio(portfolio);
//     setContentLoading(true);

//     const content = await detailQuery.refetch();
//     if (content.data?.data) {
//       setPortfolioContent(content.data.data);
//     }
//     setContentLoading(false);
//   };

//   const closeModal = () => {
//     setSelectedPortfolio(null);
//     setPortfolioContent('');
//   };

//   const handleImageError = (id: string) => {
//     setImageLoadError((prev) => new Set([...prev, id]));
//   };

//   if (isLoading) {
//     return (
//       <Layout>
//         <div className="p-8 text-center">로딩 중...</div>
//       </Layout>
//     );
//   }

//   return (
//     <Layout>
//       <div className="p-8">
//         {/* 페이지 제목 */}
//         <div className="mb-8">
//           <h1 className="text-4xl font-bold mb-2">포트폴리오</h1>
//           <p className="text-gray-400">
//             임원진의 포트폴리오 작업물들을 소개합니다
//           </p>
//         </div>

//         {/* 포트폴리오 카드 그리드 */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
//           {cards.map((portfolio) => (
//             <div
//               key={portfolio.id}
//               onClick={() => handleCardClick(portfolio)}
//               className="rounded-lg overflow-hidden bg-slate-900 border border-white/8 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/20"
//             >
//               {/* 포트폴리오 이미지 */}
//               <div className="relative w-full h-48 bg-gradient-to-br from-blue-600 to-blue-800 overflow-hidden">
//                 {portfolio.image && !imageLoadError.has(portfolio.id) && (
//                   <img
//                     src={portfolio.image}
//                     alt={portfolio.title}
//                     onError={() => handleImageError(portfolio.id)}
//                     className="w-full h-full object-cover"
//                   />
//                 )}
//               </div>

//               {/* 포트폴리오 정보 */}
//               <div className="p-4">
//                 <h3 className="text-lg font-semibold mb-2 text-white">
//                   {portfolio.title}
//                 </h3>

//                 <p className="text-sm text-gray-400 mb-3 line-clamp-2">
//                   {portfolio.description}
//                 </p>

//                 {/* 메타정보 */}
//                 <div className="text-xs text-gray-500">
//                   📅 {portfolio.date}
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* 모달 */}
//         {selectedPortfolio && (
//           <div
//             className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4"
//             onClick={closeModal}
//           >
//             <div
//               className="bg-slate-900 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-auto border border-white/8"
//               onClick={(e) => e.stopPropagation()}
//             >
//               {/* 모달 헤더 */}
//               <div className="flex items-start gap-4 p-6 border-b border-white/8">
//                 {selectedPortfolio.image && !imageLoadError.has(selectedPortfolio.id) && (
//                   <img
//                     src={selectedPortfolio.image}
//                     alt={selectedPortfolio.title}
//                     onError={() => handleImageError(selectedPortfolio.id)}
//                     className="w-24 h-24 rounded-lg object-cover flex-shrink-0"
//                   />
//                 )}
//                 <div className="flex-1">
//                   <h2 className="text-2xl font-bold mb-2 text-white">
//                     {selectedPortfolio.title}
//                   </h2>

//                   <p className="text-gray-400 mb-2">
//                     {selectedPortfolio.description}
//                   </p>

//                   <p className="text-sm text-gray-500">
//                     📅 {selectedPortfolio.date}
//                   </p>
//                 </div>

//                 <button
//                   onClick={closeModal}
//                   className="text-2xl text-gray-400 hover:text-white transition-colors"
//                 >
//                   ✕
//                 </button>
//               </div>

//               {/* 모달 콘텐츠 */}
//               <div className="p-6 text-gray-100 leading-relaxed prose prose-invert max-w-none">
//                 {contentLoading ? (
//                   <p>로딩 중...</p>
//                 ) : portfolioContent ? (
//                   <div
//                     className="whitespace-pre-wrap text-sm"
//                     dangerouslySetInnerHTML={{
//                       __html: portfolioContent
//                         .replace(/^#+\s+/gm, '<strong class="text-lg">') // 마크다운 제목 → 볼드
//                         .replace(/\n/g, '<br/>'), // 줄바꿈
//                     }}
//                   />
//                 ) : (
//                   <p>내용을 불러올 수 없습니다.</p>
//                 )}
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </Layout>
//   );
// }


// Portfolio Enhanced
import { useEffect, useState } from 'react';
import { trpc } from '@/lib/trpc';
import Layout from '@/components/Layout';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Spinner } from '@/components/ui/spinner';
import ReactMarkdown from 'react-markdown';

interface PortfolioCard {
  id: string;
  title: string;
  description: string;
  date: string;
  image: string | null;
  filePath: string;
  repositoryUrl: string;
  videoEmbed?: string | null;
}

export default function Portfolio() {
  const [portfolios, setPortfolios] = useState<PortfolioCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPortfolio, setSelectedPortfolio] = useState<PortfolioCard | null>(null);
  const [markdownContent, setMarkdownContent] = useState('');
  const [markdownLoading, setMarkdownLoading] = useState(false);

  const { data: portfolioData } = trpc.portfolio.getCards.useQuery();

  const { data: detailData } = trpc.portfolio.getDetail.useQuery(
    { fileName: selectedPortfolio?.filePath || '' },
    { enabled: !!selectedPortfolio }
  );

  useEffect(() => {
    if (portfolioData?.data) {
      setPortfolios(portfolioData.data);
      setLoading(false);
    }
  }, [portfolioData]);

  useEffect(() => {
    if (selectedPortfolio && detailData) {
      setMarkdownContent(detailData.data || '');
      setMarkdownLoading(false);
    }
  }, [detailData, selectedPortfolio]);

  const handleCardClick = (portfolio: PortfolioCard) => {
    setSelectedPortfolio(portfolio);
    setMarkdownLoading(true);
    setMarkdownContent('');
  };

  return (
    <Layout>
      <section className="container py-12">
        {/* 페이지 헤더 */}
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
            포트폴리오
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
            {/* 포트폴리오 카운트 */}
            <div className="mb-8 p-4 rounded" style={{ background: 'oklch(0.14 0.012 264)' }}>
              <p style={{ color: 'oklch(0.65 0.02 264)' }}>
                총{' '}
                <span style={{ color: 'oklch(0.60 0.20 264)', fontWeight: 'bold' }}>
                  {portfolios.length}
                </span>
                개의 포트폴리오가 로드되었습니다.
              </p>
            </div>

            {/* 포트폴리오 카드 그리드 */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {portfolios.map((portfolio) => (
                <div
                  key={portfolio.id}
                  onClick={() => handleCardClick(portfolio)}
                  className="xsbd-card rounded-lg overflow-hidden cursor-pointer transition-all hover:shadow-lg"
                  style={{
                    border: '1px solid oklch(1 0 0 / 8%)',
                    background: 'oklch(0.16 0.012 264)',
                  }}
                >
                  {/* 포트폴리오 이미지 */}
                  <div
                    style={{
                      height: '200px',
                      background: 'linear-gradient(135deg, oklch(0.45 0.22 264), oklch(0.30 0.15 264))',
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      position: 'relative',
                      overflow: 'hidden',
                    }}
                  >
                    {portfolio.image && (
                      <img
                        src={portfolio.image}
                        alt={portfolio.title}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                        }}
                      />
                    )}
                  </div>

                  {/* 카드 정보 */}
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
                      {portfolio.title}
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
                      {portfolio.description || '설명 없음'}
                    </p>

                    {/* 설명 미리보기 박스 */}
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
                        포트폴리오 날짜
                      </p>
                      <p
                        style={{
                          color: 'oklch(0.75 0.01 264)',
                          fontSize: '0.875rem',
                          marginTop: '0.25rem',
                          fontFamily: "'JetBrains Mono', monospace",
                        }}
                      >
                        📅 {portfolio.date}
                      </p>
                    </div>

                    {/* 메타정보 */}
                    <div className="flex justify-between items-center text-xs">
                      <span style={{ color: 'oklch(0.55 0.02 264)' }}>
                        📁 {portfolio.id}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* 포트폴리오 없음 메시지 */}
            {portfolios.length === 0 && (
              <div
                className="flex flex-col items-center justify-center min-h-96"
                style={{ color: 'oklch(0.55 0.02 264)' }}
              >
                <p style={{ fontSize: '1.125rem', marginBottom: '0.5rem' }}>
                  포트폴리오가 없습니다.
                </p>
                <p style={{ fontSize: '0.875rem' }}>
                  GitHub에서 리포지토리를 확인해주세요.
                </p>
              </div>
            )}
          </>
        )}
      </section>

      {/* 모달 */}
      <Dialog open={!!selectedPortfolio} onOpenChange={(open) => !open && setSelectedPortfolio(null)}>
        <DialogContent
          style={{
            background: 'oklch(0.16 0.012 264)',
            border: '1px solid oklch(1 0 0 / 8%)',
            maxHeight: '80vh',
          }}
        >
          {selectedPortfolio && (
            <>
              <DialogHeader>
                <DialogTitle
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    color: 'oklch(0.92 0.01 264)',
                  }}
                >
                  {selectedPortfolio.title}
                </DialogTitle>
              </DialogHeader>

              {/* 포트폴리오 이미지 */}
              {selectedPortfolio.image && (
                <div style={{ marginBottom: '1.5rem' }}>
                  <img
                    src={selectedPortfolio.image}
                    alt={selectedPortfolio.title}
                    style={{
                      width: '100%',
                      height: 'auto',
                      borderRadius: '0.375rem',
                      maxHeight: '300px',
                      objectFit: 'cover',
                    }}
                  />
                </div>
              )}

              {/* YouTube 영상 추가 - 이 부분! */}
              {selectedPortfolio.videoEmbed && (
                <div style={{ marginBottom: '1.5rem' }}>
                  <iframe
                    width="100%"
                    height="315"
                    src={selectedPortfolio.videoEmbed}
                    title={selectedPortfolio.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    style={{ borderRadius: '0.375rem' }}
                  />
                </div>
              )}

              {/* 메타정보 */}
              <div
                style={{
                  background: 'oklch(0.10 0.01 264)',
                  padding: '1rem',
                  borderRadius: '0.375rem',
                  marginBottom: '1.5rem',
                }}
              >
                <p style={{ color: 'oklch(0.55 0.02 264)', fontSize: '0.75rem', marginBottom: '0.5rem' }}>
                  포트폴리오 정보
                </p>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '1rem',
                    fontSize: '0.875rem',
                  }}
                >
                  <div>
                    <p style={{ color: 'oklch(0.55 0.02 264)', fontSize: '0.75rem' }}>날짜</p>
                    <p style={{ color: 'oklch(0.75 0.01 264)' }}>📅 {selectedPortfolio.date}</p>
                  </div>
                  <div>
                    <p style={{ color: 'oklch(0.55 0.02 264)', fontSize: '0.75rem' }}>설명</p>
                    <p style={{ color: 'oklch(0.75 0.01 264)' }}>{selectedPortfolio.description}</p>
                  </div>
                </div>
              </div>

              {/* 마크다운 콘텐츠 */}
              <div
                className="overflow-y-auto"
                style={{
                  maxHeight: 'calc(80vh - 400px)',
                  color: 'oklch(0.75 0.01 264)',
                }}
              >
                {markdownLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <Spinner />
                  </div>
                ) : markdownContent ? (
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
                      {markdownContent}
                    </ReactMarkdown>
                  </div>
                ) : (
                  <p style={{ color: 'oklch(0.55 0.02 264)' }}>포트폴리오 내용이 없습니다.</p>
                )}
              </div>

              {/* GitHub 링크 */}
              <div style={{ marginTop: '1rem', borderTop: '1px solid oklch(1 0 0 / 8%)', paddingTop: '1rem' }}>
                <a
                  href={selectedPortfolio.repositoryUrl}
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