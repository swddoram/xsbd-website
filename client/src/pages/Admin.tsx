// 관리자 콘텐츠 편집 페이지
// JSON 기반 간단한 콘텐츠 관리

import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Upload, Save, X, Edit2, Trash2, LogOut } from "lucide-react";
import { toast } from "sonner";
import { PRODUCTS, CASE_STUDIES, INSIGHTS, INVESTOR_INFO } from "@/lib/data";
import { trpc } from "@/lib/trpc";

export default function Admin() {
  const [, navigate] = useLocation();
  const [activeTab, setActiveTab] = useState("products");
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [isCheckingAdmin, setIsCheckingAdmin] = useState(true);

  // 관리자 로그인 상태 확인
  const statusQuery = trpc.admin.status.useQuery(undefined, {
    refetchInterval: 5000, // 5초마다 상태 확인
  });
  
  useEffect(() => {
    if (statusQuery.data) {
      setIsAdminLoggedIn(statusQuery.data.isAdmin);
      setIsCheckingAdmin(false);
    }
  }, [statusQuery.data]);
  
  useEffect(() => {
    if (statusQuery.isError) {
      setIsCheckingAdmin(false);
    }
  }, [statusQuery.isError])

  const adminLogoutMutation = trpc.admin.logout.useMutation({
    onSuccess: () => {
      setIsAdminLoggedIn(false);
      toast.success("로그아웃 되었습니다");
      // 로그인 페이지로 리다이렉트
      navigate("/admin-login");
    },
  });

  // 상태 관리
  const [products, setProducts] = useState(PRODUCTS);
  const [cases, setCases] = useState(CASE_STUDIES);
  const [insights, setInsights] = useState(INSIGHTS);
  const [investorInfo, setInvestorInfo] = useState(INVESTOR_INFO);

  const [editingProduct, setEditingProduct] = useState<any>(null);
  const [editingCase, setEditingCase] = useState<any>(null);
  const [editingInsight, setEditingInsight] = useState<any>(null);

  // 데이터 저장 뮤테이션
  const saveProductsMutation = trpc.content.saveProducts.useMutation();
  const saveCasesMutation = trpc.content.saveCases.useMutation();
  const saveInsightsMutation = trpc.content.saveInsights.useMutation();
  const saveInvestorInfoMutation = trpc.content.saveInvestorInfo.useMutation();
  const [editingInvestor, setEditingInvestor] = useState<any>(null);

  const [uploading, setUploading] = useState(false);

  // 로딩 중
  if (isCheckingAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="p-8">
          <p className="text-muted-foreground">로딩 중...</p>
        </Card>
      </div>
    );
  }

  // 관리자 로그인 필요
  if (!isAdminLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="p-8 max-w-md">
          <h1 className="text-2xl font-bold mb-4">관리자 접근</h1>
          <p className="text-muted-foreground mb-6">관리자 대시보드에 접근하려면 로그인이 필요합니다.</p>
          <Button onClick={() => navigate("/admin-login")} className="w-full mb-2">
            관리자 로그인
          </Button>
          <Button variant="outline" onClick={() => navigate("/")} className="w-full">
            홈으로 돌아가기
          </Button>
        </Card>
      </div>
    );
  }

  // 이미지 업로드 핸들러
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, callback: (url: string) => void) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const reader = new FileReader();
      reader.onload = (event) => {
        const dataUrl = event.target?.result as string;
        callback(dataUrl);
        toast.success("이미지 업로드 완료!");
      };
      reader.readAsDataURL(file);
    } catch (error) {
      toast.error("이미지 업로드 실패");
    } finally {
      setUploading(false);
    }
  };

  // ─── 제품 관리 ───────────────────────────────────────────────────────────
  const handleSaveProduct = () => {
    let updatedProducts;
    if (!editingProduct.name || !editingProduct.description) {
      toast.error("필수 항목을 입력해주세요");
      return;
    }

    if (editingProduct.id && products.find(p => p.id === editingProduct.id)) {
      setProducts(products.map(p => p.id === editingProduct.id ? editingProduct : p));
      setProducts(updatedProducts);
      toast.success("제품이 수정되었습니다");
    } else {
      const newProduct = {
        ...editingProduct,
        id: editingProduct.id || `product-${Date.now()}`,
      };
      setProducts([...products, newProduct]);
      toast.success("새 제품이 추가되었습니다");
    }
    setEditingProduct(null);
    
    // 데이터 저장
    saveProductsMutation.mutate(updatedProducts || products);
  };

  const handleDeleteProduct = (id: string) => {
    setProducts(products.filter(p => p.id !== id));
    toast.success("제품이 삭제되었습니다");
  };

  // ─── 사례연구 관리 ───────────────────────────────────────────────────────
  const handleSaveCase = () => {
    if (!editingCase.title || !editingCase.description) {
      toast.error("필수 항목을 입력해주세요");
      return;
    }

    if (editingCase.id && cases.find(c => c.id === editingCase.id)) {
      setCases(cases.map(c => c.id === editingCase.id ? editingCase : c));
      toast.success("사례연구가 수정되었습니다");
    } else {
      const newCase = {
        ...editingCase,
        id: editingCase.id || `case-${Date.now()}`,
      };
      setCases([...cases, newCase]);
      toast.success("새 사례연구가 추가되었습니다");
    }
    setEditingCase(null);
  };

  const handleDeleteCase = (id: string) => {
    setCases(cases.filter(c => c.id !== id));
    toast.success("사례연구가 삭제되었습니다");
  };

  // ─── 블로그 관리 ──────────────────────────────────────────────────────────
  const handleSaveInsight = () => {
    if (!editingInsight.title || !editingInsight.excerpt) {
      toast.error("필수 항목을 입력해주세요");
      return;
    }

    if (editingInsight.id && insights.find(i => i.id === editingInsight.id)) {
      setInsights(insights.map(i => i.id === editingInsight.id ? editingInsight : i));
      toast.success("블로그 글이 수정되었습니다");
    } else {
      const newInsight = {
        ...editingInsight,
        id: editingInsight.id || `insight-${Date.now()}`,
      };
      setInsights([...insights, newInsight]);
      toast.success("새 블로그 글이 추가되었습니다");
    }
    setEditingInsight(null);
  };

  const handleDeleteInsight = (id: string) => {
    setInsights(insights.filter(i => i.id !== id));
    toast.success("블로그 글이 삭제되었습니다");
  };

  // ─── 투자자 정보 관리 ─────────────────────────────────────────────────────
  const handleSaveInvestor = () => {
    setInvestorInfo(editingInvestor);
    toast.success("투자자 정보가 저장되었습니다");
    setEditingInvestor(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-12">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold">관리자 대시보드</h1>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => navigate("/")}>
              사이트로 돌아가기
            </Button>
            <Button
              variant="destructive"
              onClick={() => adminLogoutMutation.mutate()}
              disabled={adminLogoutMutation.isPending}
            >
              <LogOut size={16} className="mr-2" />
              {adminLogoutMutation.isPending ? "로그아웃 중..." : "로그아웃"}
            </Button>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="products">제품</TabsTrigger>
            <TabsTrigger value="cases">사례연구</TabsTrigger>
            <TabsTrigger value="insights">블로그</TabsTrigger>
            <TabsTrigger value="investor">투자자정보</TabsTrigger>
          </TabsList>

          {/* ─── 제품 편집 ─────────────────────────────────────────────────── */}
          <TabsContent value="products" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">제품 관리</h2>
              <Button onClick={() => setEditingProduct({ name: "", description: "", tagline: "", features: [] })}>
                새 제품 추가
              </Button>
            </div>

            {editingProduct ? (
              <Card className="p-6 space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">제품 편집</h3>
                  <button onClick={() => setEditingProduct(null)}>
                    <X size={20} />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">제품명 *</label>
                    <Input
                      value={editingProduct.name}
                      onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                      placeholder="제품명"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">태그라인</label>
                    <Input
                      value={editingProduct.tagline}
                      onChange={(e) => setEditingProduct({ ...editingProduct, tagline: e.target.value })}
                      placeholder="짧은 설명"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">설명 *</label>
                    <Textarea
                      value={editingProduct.description}
                      onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                      placeholder="제품 설명"
                      rows={4}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">이미지</label>
                    <div className="flex items-center gap-4">
                      {editingProduct.image && (
                        <img
                          src={editingProduct.image}
                          alt="preview"
                          className="w-24 h-24 object-cover rounded"
                        />
                      )}
                      <label className="cursor-pointer">
                        <div className="flex items-center gap-2 px-4 py-2 border rounded hover:bg-muted">
                          <Upload size={16} />
                          <span>이미지 선택</span>
                        </div>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleImageUpload(e, (url) => setEditingProduct({ ...editingProduct, image: url }))}
                          disabled={uploading}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button onClick={handleSaveProduct}>
                      <Save size={16} className="mr-2" />
                      저장
                    </Button>
                    <Button variant="outline" onClick={() => setEditingProduct(null)}>
                      취소
                    </Button>
                  </div>
                </div>
              </Card>
            ) : (
              <div className="grid gap-4">
                {products.map((product) => (
                  <Card key={product.id} className="p-4 flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">{product.name}</h3>
                      <p className="text-sm text-muted-foreground">{product.tagline}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setEditingProduct(product)}
                      >
                        <Edit2 size={16} />
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleDeleteProduct(product.id)}
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* ─── 사례연구 편집 ───────────────────────────────────────────────── */}
          <TabsContent value="cases" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">사례연구 관리</h2>
              <Button onClick={() => setEditingCase({ title: "", description: "", team: "", duration: "", platform: "" })}>
                새 사례 추가
              </Button>
            </div>

            {editingCase ? (
              <Card className="p-6 space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">사례연구 편집</h3>
                  <button onClick={() => setEditingCase(null)}>
                    <X size={20} />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">제목 *</label>
                    <Input
                      value={editingCase.title}
                      onChange={(e) => setEditingCase({ ...editingCase, title: e.target.value })}
                      placeholder="사례 제목"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">설명 *</label>
                    <Textarea
                      value={editingCase.description}
                      onChange={(e) => setEditingCase({ ...editingCase, description: e.target.value })}
                      placeholder="사례 설명"
                      rows={4}
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">팀 규모</label>
                      <Input
                        value={editingCase.team}
                        onChange={(e) => setEditingCase({ ...editingCase, team: e.target.value })}
                        placeholder="예: 12명"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">개발 기간</label>
                      <Input
                        value={editingCase.duration}
                        onChange={(e) => setEditingCase({ ...editingCase, duration: e.target.value })}
                        placeholder="예: 18개월"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">플랫폼</label>
                      <Input
                        value={editingCase.platform}
                        onChange={(e) => setEditingCase({ ...editingCase, platform: e.target.value })}
                        placeholder="예: PC / Steam"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">이미지</label>
                    <div className="flex items-center gap-4">
                      {editingCase.image && (
                        <img
                          src={editingCase.image}
                          alt="preview"
                          className="w-24 h-24 object-cover rounded"
                        />
                      )}
                      <label className="cursor-pointer">
                        <div className="flex items-center gap-2 px-4 py-2 border rounded hover:bg-muted">
                          <Upload size={16} />
                          <span>이미지 선택</span>
                        </div>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleImageUpload(e, (url) => setEditingCase({ ...editingCase, image: url }))}
                          disabled={uploading}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button onClick={handleSaveCase}>
                      <Save size={16} className="mr-2" />
                      저장
                    </Button>
                    <Button variant="outline" onClick={() => setEditingCase(null)}>
                      취소
                    </Button>
                  </div>
                </div>
              </Card>
            ) : (
              <div className="grid gap-4">
                {cases.map((caseItem) => (
                  <Card key={caseItem.id} className="p-4 flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">{caseItem.title}</h3>
                      <p className="text-sm text-muted-foreground">{caseItem.subtitle}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setEditingCase(caseItem)}
                      >
                        <Edit2 size={16} />
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleDeleteCase(caseItem.id)}
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* ─── 블로그 편집 ───────────────────────────────────────────────── */}
          <TabsContent value="insights" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">블로그 관리</h2>
              <Button onClick={() => setEditingInsight({ title: "", excerpt: "", author: "", category: "" })}>
                새 글 작성
              </Button>
            </div>

            {editingInsight ? (
              <Card className="p-6 space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">블로그 글 편집</h3>
                  <button onClick={() => setEditingInsight(null)}>
                    <X size={20} />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">제목 *</label>
                    <Input
                      value={editingInsight.title}
                      onChange={(e) => setEditingInsight({ ...editingInsight, title: e.target.value })}
                      placeholder="글 제목"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">요약 *</label>
                    <Textarea
                      value={editingInsight.excerpt}
                      onChange={(e) => setEditingInsight({ ...editingInsight, excerpt: e.target.value })}
                      placeholder="글 요약"
                      rows={3}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">저자</label>
                      <Input
                        value={editingInsight.author}
                        onChange={(e) => setEditingInsight({ ...editingInsight, author: e.target.value })}
                        placeholder="저자명"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">카테고리</label>
                      <Input
                        value={editingInsight.category}
                        onChange={(e) => setEditingInsight({ ...editingInsight, category: e.target.value })}
                        placeholder="카테고리"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">이미지</label>
                    <div className="flex items-center gap-4">
                      {editingInsight.image && (
                        <img
                          src={editingInsight.image}
                          alt="preview"
                          className="w-24 h-24 object-cover rounded"
                        />
                      )}
                      <label className="cursor-pointer">
                        <div className="flex items-center gap-2 px-4 py-2 border rounded hover:bg-muted">
                          <Upload size={16} />
                          <span>이미지 선택</span>
                        </div>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleImageUpload(e, (url) => setEditingInsight({ ...editingInsight, image: url }))}
                          disabled={uploading}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button onClick={handleSaveInsight}>
                      <Save size={16} className="mr-2" />
                      저장
                    </Button>
                    <Button variant="outline" onClick={() => setEditingInsight(null)}>
                      취소
                    </Button>
                  </div>
                </div>
              </Card>
            ) : (
              <div className="grid gap-4">
                {insights.map((insight) => (
                  <Card key={insight.id} className="p-4 flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">{insight.title}</h3>
                      <p className="text-sm text-muted-foreground">{insight.author} • {insight.category}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setEditingInsight(insight)}
                      >
                        <Edit2 size={16} />
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleDeleteInsight(insight.id)}
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* ─── 투자자 정보 편집 ──────────────────────────────────────────── */}
          <TabsContent value="investor" className="space-y-6">
            <h2 className="text-2xl font-bold">투자자 정보 관리</h2>

            {editingInvestor ? (
              <Card className="p-6 space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">투자자 정보 편집</h3>
                  <button onClick={() => setEditingInvestor(null)}>
                    <X size={20} />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">회사 소개</label>
                    <Textarea
                      value={editingInvestor.about}
                      onChange={(e) => setEditingInvestor({ ...editingInvestor, about: e.target.value })}
                      placeholder="회사 소개"
                      rows={4}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">연락처</label>
                    <Input
                      value={editingInvestor.contact}
                      onChange={(e) => setEditingInvestor({ ...editingInvestor, contact: e.target.value })}
                      placeholder="이메일 또는 연락처"
                    />
                  </div>

                  <div className="flex gap-2">
                    <Button onClick={handleSaveInvestor}>
                      <Save size={16} className="mr-2" />
                      저장
                    </Button>
                    <Button variant="outline" onClick={() => setEditingInvestor(null)}>
                      취소
                    </Button>
                  </div>
                </div>
              </Card>
            ) : (
              <Card className="p-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2">회사 소개</h3>
                    <p className="text-muted-foreground">{investorInfo.about}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">연락처</h3>
                    <p className="text-muted-foreground">{investorInfo.contact}</p>
                  </div>
                  <Button onClick={() => setEditingInvestor(investorInfo)}>
                    <Edit2 size={16} className="mr-2" />
                    편집
                  </Button>
                </div>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
