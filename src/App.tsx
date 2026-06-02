import React, { useState, useEffect, useRef } from "react";
import { 
  FileSignature, 
  UserCheck, 
  Wallet, 
  HeartHandshake, 
  ArrowLeftRight, 
  Activity, 
  Scroll, 
  AlertTriangle, 
  GraduationCap, 
  CheckSquare, 
  Shield, 
  Heart, 
  Car,
  Search,
  Globe,
  BookOpen,
  Award,
  Play,
  ArrowRight,
  X,
  Check,
  Lock,
  Video,
  Smartphone,
  Fingerprint,
  Tv,
  AlertCircle,
  HelpCircle,
  Copy,
  Code,
  Sparkles,
  RefreshCw,
  Eye,
  Info
} from "lucide-react";
import { productsData, Product } from "./productsData";

// Icon Mapper
const IconComponent = ({ name, size = 24 }: { name: string; size?: number }) => {
  const icons: { [key: string]: React.ComponentType<any> } = {
    FileSignature, 
    UserCheck, 
    Wallet, 
    HeartHandshake, 
    ArrowLeftRight, 
    Activity, 
    Scroll, 
    AlertTriangle, 
    GraduationCap, 
    CheckSquare, 
    Shield, 
    Heart, 
    Car
  };
  const SelectedIcon = icons[name] || HelpCircle;
  return <SelectedIcon size={size} />;
};

export default function App() {
  const [products] = useState<Product[]>(productsData);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"all" | "finance" | "care" | "auth">("all");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Hover effect state for visualizer
  const [hoveredNodeId, setHoveredNodeId] = useState<number | null>(null);
  
  // Copied indicator state
  const [copiedId, setCopiedId] = useState<number | null>(null);

  // Simulator General States
  const [simState, setSimState] = useState<"idle" | "running" | "success" | "alerting" | "error">("idle");
  const [simOutput, setSimOutput] = useState<string[]>([]);
  const [simProgress, setSimProgress] = useState(0);
  
  // Custom simulator variable inputs
  const [simInput1, setSimInput1] = useState("");
  const [simInput2, setSimInput2] = useState("");
  const [simChecked, setSimChecked] = useState(false);
  const [simCanvasPoints, setSimCanvasPoints] = useState<{x: number, y: number}[]>([]);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Clear simulator when switching products
  useEffect(() => {
    setSimState("idle");
    setSimOutput([]);
    setSimProgress(0);
    setSimInput1("");
    setSimInput2("");
    setSimChecked(false);
    setSimCanvasPoints([]);
  }, [selectedProduct]);

  // Handle visualizer node click
  const handleNodeClick = (id: number) => {
    const prod = products.find(p => p.id === id);
    if (prod) {
      setSelectedProduct(prod);
    }
  };

  // Filter products based on search and category
  const filteredProducts = products.filter(p => {
    const matchesSearch = 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.nameKr.includes(searchQuery) ||
      p.originalTitle.includes(searchQuery) ||
      p.problem.includes(searchQuery) ||
      p.solution.includes(searchQuery);
    
    const matchesCategory = selectedCategory === "all" ? true : p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleCopyLink = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    const fakeUrl = `https://ilham.kr/products/${product.name.toLowerCase().replace(/\s+/g, "-")}`;
    navigator.clipboard.writeText(fakeUrl);
    setCopiedId(product.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Custom Markdown block-based renderer for the Business Plan left panel
  const renderPlanMarkdown = (planText: string) => {
    const lines = planText.split("\n");
    const elements: React.ReactNode[] = [];
    let inTable = false;
    let tableRows: string[][] = [];

    const flushTable = (key: number) => {
      if (tableRows.length === 0) return null;
      const headers = tableRows[0];
      const dataRows = tableRows.slice(1);
      inTable = false;
      const rowsToRender = tableRows;
      tableRows = [];

      return (
        <div className="table-responsive" key={`table-${key}`} style={{ margin: "20px 0", overflowX: "auto" }}>
          <table>
            <thead>
              <tr>
                {headers.map((h, i) => <th key={i}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {dataRows.map((row, rIdx) => (
                <tr key={rIdx}>
                  {row.map((cell, cIdx) => <td key={cIdx} dangerouslySetInnerHTML={{ __html: cell }} />)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    };

    lines.forEach((line, idx) => {
      const trimmed = line.trim();

      // Table parsing
      if (trimmed.startsWith("|")) {
        inTable = true;
        const cells = line.split("|").map(c => c.trim()).filter((_, i, arr) => i > 0 && i < arr.length - 1);
        if (!line.includes("---")) {
          // Format bold items in cells
          const formattedCells = cells.map(cell => 
            cell.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
          );
          tableRows.push(formattedCells);
        }
        return;
      } else if (inTable) {
        const tableElement = flushTable(idx);
        if (tableElement) elements.push(tableElement);
      }

      if (trimmed.startsWith("## ")) {
        elements.push(<h2 key={idx} style={{ marginTop: "32px", color: "#fff", fontSize: "20px", fontWeight: 800, borderBottom: "1px solid var(--border-color)", paddingBottom: "8px", marginBottom: "16px" }}>{trimmed.replace("## ", "")}</h2>);
      } else if (trimmed.startsWith("### ")) {
        elements.push(<h3 key={idx} style={{ marginTop: "24px", color: "var(--secondary)", fontSize: "16px", fontWeight: 700, marginBottom: "10px" }}>{trimmed.replace("### ", "")}</h3>);
      } else if (trimmed.startsWith("- **") || trimmed.startsWith("- ")) {
        const rawContent = trimmed.replace(/^- /, "");
        // Format bold prefix
        const formatted = rawContent
          .replace(/^\*\*(.*?)\*\*:/, "<strong>$1</strong>:")
          .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
        
        elements.push(
          <li key={idx} style={{ marginLeft: "20px", marginBottom: "8px", listStyleType: "square", color: "#d1d5db" }} dangerouslySetInnerHTML={{ __html: formatted }} />
        );
      } else if (trimmed.startsWith("1. **") || /^\d+\.\s/.test(trimmed)) {
        const formatted = trimmed
          .replace(/^\d+\.\s\*\*(.*?)\*\*:/, "<strong>$1</strong>:")
          .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
        elements.push(
          <li key={idx} style={{ marginLeft: "20px", marginBottom: "8px", listStyleType: "decimal", color: "#d1d5db" }} dangerouslySetInnerHTML={{ __html: formatted }} />
        );
      } else if (trimmed === "") {
        // Skip spacer
      } else {
        const formatted = trimmed.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
        elements.push(
          <p key={idx} style={{ marginBottom: "16px", color: "#d1d5db", fontSize: "14px", lineHeight: "1.7" }} dangerouslySetInnerHTML={{ __html: formatted }} />
        );
      }
    });

    if (inTable) {
      const tableElement = flushTable(lines.length);
      if (tableElement) elements.push(tableElement);
    }

    return elements;
  };

  // SIMULATOR RUNNER TRIGGER
  const runSimulator = () => {
    if (!selectedProduct) return;
    setSimState("running");
    setSimOutput(["[INFO] AI + DID 통합 보안 프레임워크 초기화...", "[INFO] OmniOne 블록체인 노드 검증 개시..."]);
    setSimProgress(10);

    const type = selectedProduct.demoType;

    // Signature Canvas Drawing
    if (type === "sign-proxy" && canvasRef.current) {
      const ctx = canvasRef.current.getContext("2d");
      if (ctx) {
        ctx.clearRect(0,0, 300, 150);
        ctx.strokeStyle = "#10b981";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(30, 75);
        ctx.bezierCurveTo(80, 20, 120, 130, 170, 75);
        ctx.bezierCurveTo(200, 40, 240, 110, 270, 75);
        ctx.stroke();
      }
    }

    let currentProgress = 10;
    const interval = setInterval(() => {
      currentProgress += 15;
      if (currentProgress >= 100) {
        clearInterval(interval);
        setSimProgress(100);
        
        // Final success or action state based on product
        setTimeout(() => {
          setSimState("success");
          triggerSimulatorFinalOutput(type);
        }, 500);
      } else {
        setSimProgress(currentProgress);
        injectRunningLogs(type, currentProgress);
      }
    }, 400);
  };

  const injectRunningLogs = (type: string, progress: number) => {
    const logsMap: { [key: string]: { [key: number]: string } } = {
      "sign-proxy": {
        25: "[AI] 대리인 제출 종이인감 OCR 진위 검증 완료 (진위율 99.8%)",
        40: "[DID] 위임자(본인) 발급 모바일 대리 서명 VC 확인 (유효기간 이내)",
        55: "[AI] 위임자 원격 화상 안면 생체(Liveness) 오라클 연결 중...",
        70: "[AI] 딥페이크 센서 검증: PASS | 생존 반응: 일치",
        85: "[DID] 블록체인 스마트 계약 최종 봉인 서명키 생성 완료"
      },
      "face-verify": {
        25: "[DID] 일회성 AI 면접 자격증명(VC) 리딩 성공 (Issuer: 행안부)",
        40: "[DID] 영지식 증명(ZKP) 생성: 주민번호 미공개로 홍길동 본인 확인 완료",
        55: "[AI] 웹캠 프레임 로딩 - 딥페이크 오디오/비디오 다차원 센싱 동작",
        70: "[AI] 실시간 척도: Liveness Confidence 99.98% | Fake Vector 0.01%",
        85: "[AI] GPT 대리 응답 음성 지연/무작위 어휘 분석 필터 적용 완료"
      },
      "bound-wallet": {
        25: "[DID] 법무부 출입국 API 연동 - 비자 상태(E-9) 실시간 쿼리 성공",
        40: "[AI] 근로노동부 표준계약서 다국어 AI 자동 번역 탑재 (영어, 크메르어, 베트남어)",
        55: "[AI] 다국어 챗봇: 근로 조건 독소 조항(위험 이중 계약) 0건 감지",
        70: "[DID] 모바일 급여 계좌 발급 및 해외 송금(Remittance) 원장 세팅",
        85: "[DID] 블록체인 기반의 외국인 노동 계약지갑(Bound VC) 저장 승인"
      },
      "care-proxy": {
        25: "[DID] 환자-보호자 모바일 가족관계증명서 VC 인증 요청 접수",
        40: "[DID] 영지식 증명(ZKP) 쿼리: 환자의 배우자/직계가족 여부 확인 완료 (주소 미노출)",
        55: "[AI] 수술 위험 및 보험 약관 어려운 용어 3줄 핵심 요약 완료",
        70: "[AI] 보호자 동의 음성 설명 리스닝 가이드 전송 완료",
        85: "[DID] 수술 동의 및 치료 위임 디지털 증명서 블록체인 발행 서명"
      },
      "trade-poh": {
        25: "[AI] 신규 거래자 AI 안면 Liveness 인식 및 매칭 분석",
        40: "[AI] 대포폰 다중 생성 봇(Bot) 감지 스크리닝: 시빌(Sybil) 공격 0건 감지",
        55: "[DID] 옴니원 DID 기반 고유 식별자 1인 1계정 실제 인간 증명서 생성",
        70: "[DID] 타 중고 플랫폼 과거 누적 거래 이력 신뢰 배지(VC) 동기화",
        85: "[DID] 검증 완료: 실제 인간(PoH) 신뢰 마크 발급 승인"
      },
      "life-sensor": {
        25: "[AI] 홈 IoT 센서 활성화 (레이더, 스마트 전력량계, 수도미터)",
        40: "[AI] 어르신 행동 패턴 모델 로딩 완료 (수면 시간, 활동 반경 패턴 학습)",
        55: "[AI] 실시간 동선 패턴 교차 분석 중 - 카메라 침습 감시 제외",
        70: "[AI] 상태 판정: 안전 등급 A | 활동 생존 자격증명(VC) 갱신 주기 5초 설정",
        85: "[DID] 지자체 돌봄 관제망 실시간 프라이버시 보호 연계망 안정 연결"
      },
      "will-smartcontract": {
        25: "[DID] 디지털 유언장 자필 비디오/생체 음성 인증 키 검증",
        40: "[DID] 사망 연동 조건부 스마트 계약(Oraclized Contract) 컴파일 성공",
        55: "[DID] 정부 행안부 사망신고 API 및 병원 사망 진단서 오라클 상태 체크 중...",
        70: "[DID] 상태 감지 트리거 대기 중... (사망 원장 인증 쿼리)",
        85: "[DID] 상속인 지정 암호화폐 디지털 지갑 복구 시나리오 로딩 완료"
      },
      "rescue-scanner": {
        25: "[AI] 사고 현장 수집 엑스레이 및 치과 의료 기록 로딩 완료",
        40: "[AI] 실종자 유가족 DNA 염기서열 친족 대조 연산 알고리즘 구동",
        55: "[AI] 법의학적 골격 특징점 매치 및 AI 비전 픽셀 매칭 분석 중...",
        70: "[DID] 희생자 개인정보 및 생체 데이터 보호용 DID 동형암호 터널 연결",
        85: "[AI] 딥페이크 사칭 가짜 유가족 접수 필터 스크리닝 성공"
      },
      "folio-degree": {
        25: "[DID] 서강대학교/POSTECH 학사 정보 연동 완료 (학적 DB 쿼리)",
        40: "[DID] 졸업생 캡스톤 디자인 프로젝트 지도교수 서명 서명키 대조",
        55: "[DID] 블록체인 졸업장 자격증명(VC) 발행 및 암호화 해시 매핑",
        70: "[DID] 선택적 정보 공개 ZKP 모듈: 주민번호 뒷자리 및 C학점 이하 성적 소거 필터링",
        85: "[DID] 원티드/사람인 채용 API 연동용 학력 인증 포트폴리오 패키지 완료"
      },
      "vow-checker": {
        25: "[AI] 후보자 공약 원본 텍스트 수집 및 타임스탬프 DID 체인 등록",
        40: "[AI] LLM 기반 예산 추산 연산 개시 (재정 타당성 10개년 시뮬레이션)",
        55: "[AI] 대한민국 헌법 및 기존 세법/지방행정법 조례 AI 법률 검색 충돌 점검",
        70: "[AI] 후보자 국회 회의록, 과거 TV 토론 10년치 발언 일관성(Consistency) 추적",
        85: "[DID] 조작 불가능한 AI 팩트체크 검증 결과 리포트 DID VC 작성 완료"
      },
      "pass-site": {
        25: "[DID] 근로자 안전 교육 이수증 및 특수 면허(용접) DID 리딩 성공",
        40: "[AI] 게이트 카메라 비전 분석: 안전모(Helmet) 미착용 상태 감지",
        55: "[AI] 경고: 안전장구를 착용하여 주십시오 ➡️ 안전모 착용 검증 완료",
        70: "[AI] 게이트 출입 승인: 얼굴 Liveness 99.7% 일치",
        85: "[DID] 현장 안전 노무 스마트 기록 작성 및 블록체인 출퇴근 기록 저장"
      },
      "pet-nose": {
        25: "[AI] 반려동물 카메라 모듈 연결 - 비문(코 주름) 이미지 전처리",
        40: "[AI] PIAT(Pet Identification) 안면 윤곽 특징 추출 알고리즘 구동",
        55: "[AI] 코 무늬 미세 능선 픽셀 비교 대조 성공 (일치도 99.85%)",
        70: "[DID] 보호자 신원과 1:1 연동된 펫 DID 모바일 식별 증명서 로드",
        85: "[DID] 동물병원 EMR 연동 펫보험 즉시 청구 조건 확인 완료"
      },
      "drive-telemetry": {
        25: "[DID] 임차인 운전자 모바일 DID 지갑 리딩 완료 (만 26세 이상 증명)",
        40: "[AI] 운전석 카메라 안면 매칭 검증: 승인된 운전자 홍길동 확인 성공",
        55: "[AI] 시동 허용 트리거 전송 ➡️ 차량 시동 완료",
        70: "[AI] 실시간 텔레매틱스(OBD2) 주행 모니터링 (급가속/급감속 스코어 분석)",
        85: "[DID] 주행 블랙박스 및 차량 충격 센서 데이터 블록체인 해시 기록 중..."
      }
    };

    const typeLogs = logsMap[type];
    const matchingLog = typeLogs ? Object.keys(typeLogs).map(Number).filter(k => k <= progress).pop() : null;
    
    if (matchingLog !== undefined && matchingLog !== null && typeLogs) {
      const newLog = typeLogs[matchingLog];
      setSimOutput(prev => {
        if (prev.includes(newLog)) return prev;
        return [...prev, newLog];
      });
    }
  };

  const triggerSimulatorFinalOutput = (type: string) => {
    const finalMap: { [key: string]: any } = {
      "sign-proxy": [
        "🔥 [AI] 대리인 제출 신분증 진위 검증 성공 (100% 진품)",
        "✅ [DID] 위임장 검증가능 자격증명(VC) 블록체인 원본 검증 성공",
        "📞 [AI] 위임자 원격 화상 동의 획득 (Liveness 안면 인식 완료)",
        "🔒 [DID] 위임 서명 블록체인 스마트 계약 최종 봉인 완료",
        "🎉 [성공] 대리 계약 사기가 완벽하게 방지되었습니다!"
      ],
      "face-verify": [
        "🆔 [DID] 영지식 증명(ZKP) 기반 익명 신원 검증: 홍길동 (YES)",
        "🎥 [AI] 실시간 Liveness 검증 완료: 사진/화면 우회 시도 차단",
        "🎤 [AI] 오디오 딥페이크 변조 분석: 진짜 육성으로 확인 (Deepfake율 0.01%)",
        "📝 [DID] 면접 진행 무결성 검증 로그 블록체인 타임스탬프 기록 완료",
        "🎉 [성공] AI 면접 대리 응시 및 딥페이크 사칭이 방지되었습니다!"
      ],
      "bound-wallet": [
        "📕 [DID] E-9 비자 상태 적합 검증 완료 (합법 취업 상태)",
        "📜 [AI] 스마트 다국어 근로 계약 합의 서명 완료",
        "💰 [DID] DID 급여 전용 합법 핀테크 계좌 개설 완료",
        "🎉 [성공] 외국인 근로자 DID 지갑에 안전 계약서가 저장되었습니다!"
      ],
      "care-proxy": [
        "🏥 [DID] 환자 보호자 원격 위임 ZKP 가족관계 검증 통과",
        "💡 [AI] 14페이지 상당의 복잡한 수술 동의서 핵심 3줄 요약 제공 성공",
        "✍️ [DID] 보호자 원격 모바일 수술 동의 최종 승인 서명 완료",
        "🎉 [성공] 응급실 수술 수용 대리 동의 절차가 무결하게 체결되었습니다!"
      ],
      "trade-poh": {
        "normal": [
          "👥 [AI] 1인 1계정 생체 특징 매핑: PASS",
          "👤 [DID] 옴니원 DID 기반 실제 인간 증명서(PoH VC) 생성 완료",
          "📈 [DID] 중고나라/번개장터 거래 신뢰 배지 획득 (신뢰지수 98.5%)",
          "🎉 [성공] 검증된 '진짜 인간' 신분증이 중고장터 계정에 귀속되었습니다!"
        ],
        "fraud": [
          "🚫 [경고] 동일 생체 데이터로 생성된 다중 계정이 탐지되었습니다!",
          "❌ [차단] 시빌 공격(Sybil Attack) 방어 작동: 계정 추가 생성을 제한합니다.",
          "🚨 [보안] 매크로 업자 대포계정 봇(Bot) 스크리닝 실패: 튕겨냄!"
        ]
      } as any,
      "life-sensor": {
        "normal": [
          "📡 [AI] 홈 IoT 센서 실시간 비침습 패턴 감지 중...",
          "💚 [AI] 24시간 동안 주기적 활동 14회 감지 (안전 상태)",
          "📝 [DID] 생존 인증 자격증명(VC) 지자체 익명 연계 완료 (프라이버시 100% 보호)",
          "🎉 [정상] 어르신이 자택에서 안전하게 활동 중이십니다."
        ],
        "danger": [
          "🚨 [비상] 12시간 동안 활동 감지 전무! (레이더 비활성)",
          "🔌 [비상] 스마트 전기/수도 사용량 0% 임계치 도달!",
          "📢 [AI] 이상 행동 패턴 감지: 독거노인 고독사 위험 상황 판정!",
          "🚒 [긴급] 119 소방 지자체 긴급 구조 및 생활지원사 응급 상황 즉시 전송!",
          "🚨 [경고] 비상 골든타임 구조대가 현장으로 급파됩니다!"
        ]
      } as any,
      "will-smartcontract": {
        "alive": [
          "🔒 [대기] 디지털 유언장 봉인 상태 (보안 해시 100%)",
          "🔎 [오라클] 행정안전부 사망신고 API 쿼리 결과: 생존 (Alive)",
          "❌ [상태] 계약 실행 조건 미충족. 유언장 열람 및 자산 전송 불가."
        ],
        "death": [
          "🔔 [트리거] 행정안전부 사망신고 API 및 병원 사망 원장 쿼리 완료: 사망 확인 (Verified Deceased)",
          "🔓 [잠금해제] 봉인된 디지털 유언장(DID VC) 자동 잠금 해제 성공",
          "⛓️ [스마트계약] 조건부 스마트 계약 유언 내용 자동 개시",
          "💰 [자산상속] 지정된 블록체인 상속인 지갑으로 암호화폐 10.5 ETH 및 디지털 저작권 소유권 이전 완료!",
          "🎉 [성공] 분쟁 없는 무결한 디지털 자산 상속이 완료되었습니다!"
        ]
      } as any,
      "rescue-scanner": [
        "💀 [AI] 훼손 유해 골격 X-ray 및 치아 파노라마 분석 매칭 완료",
        "🧬 [AI] 친족 관계 DNA 염기서열 매치 알고리즘 판정 성공",
        "🔒 [DID] 법의학 정보 암호화 DID 전송 완료 (유출 원천 방지)",
        "📑 [AI] 인터폴 DVI 표준 포맷 희생자 신원 매칭 보고서 자동 생성 완료",
        "🎉 [성공] 희생자의 신원이 99.98% 일치도로 즉각 식별되었습니다!"
      ],
      "folio-degree": [
        "🎓 [DID] 서강대학교 컴퓨터공학과 학위 수여 VC 발급 완료",
        "💻 [DID] 캡스톤 1등 프로젝트 및 GitHub 원본 경력 서명 완료",
        "🛡️ [DID] ZKP 선택적 정보 공개: 불필요한 성적(C학점 등) 가림 처리 PASS",
        "🎉 [성공] 위변조 없는 블록체인 학위/포트폴리오가 이력서 플랫폼에 전송되었습니다!"
      ],
      "vow-checker": [
        "📊 [AI] 공약: '연 소득 2억 이하 청년 1인당 1억 원 무이자 대출'",
        "📉 [AI] LLM 예산 추산 결과: 연간 250조 원 소요 (국가 예산의 38% 돌파, 재정 파탄 위험)",
        "⚖️ [AI] 법률 검토: 지방 재정 지원법 3조 2항 위배 소지 농후",
        " consistency [AI] 후보자 과거 TV 발언 대비 공약 일관성 15% 미만 (최악의 포퓰리즘 판정)",
        "🎉 [성공] 유권자 보호를 위한 블록체인 AI 공약 검증 DID 보고서가 배포되었습니다!"
      ],
      "pass-site": [
        "👷 [DID] 근로자 건설 기초안전 VC 검증 완료 (합격)",
        "🪖 [AI] 비전 AI 스크리닝: 안전모(Helmet) & 반사조끼 착용 상태 검증 통과",
        "🔓 [AI] 0.2초 안면 매칭 통과 ➡️ 게이트 열림 (Gate Open)",
        "🎉 [성공] 스마트 안전 규격에 맞는 인력만 건설 현장에 입장하였습니다!"
      ],
      "pet-nose": [
        "🐶 [AI] 비문(Nose Print Ridge) 픽셀 매칭 대조 성공 (보호자 일치)",
        "🆔 [DID] 라온시큐어 옴니원 디지털 아이디 펫 등록증 로드",
        "🏥 [DID] 동물병원 진료 내역 EMR 위변조 점검 통과",
        "🎉 [성공] 대리 청구 없는 펫보험 100% 자동 청구 승인 완료!"
      ],
      "drive-telemetry": {
        "normal": [
          "🚗 [DID] 운전자 DID 실시간 검증 성공: 임차인 홍길동 본인 확인",
          "📈 [AI] OBD2 운전 스코어링: 안전 운전 등급 A+ (급가속 없음)",
          "🎉 [정상] 안전 주행 중이며 실시간 주행 원장 해시가 블록체인에 동기화되고 있습니다."
        ],
        "crash": [
          "💥 [사고감지] 3축 가속도 센서 충격 감지: 8.5G 중력가속도 감지!",
          "🛑 [AI] 주행 정보 분석: 충돌 1초 전 브레이크 가압률 95% (제동 동작 확인)",
          "🔒 [DID] 사고 상황 블랙박스 녹화본 해시 블록체인 타임스탬프 원장 긴급 봉인 완료",
          "📞 [AI] 졸음 운전 방지 AI 스크리닝 로그와 운전자 DID 교차 분석",
          "🚨 [성공] 사고 과실 분쟁을 방지하기 위한 운전자 텔레매틱스 블랙박스 증거가 완벽하게 확보되었습니다!"
        ]
      } as any
    };

    let result = finalMap[type];

    // Handle nested states
    if (type === "trade-poh") {
      result = simChecked ? finalMap["trade-poh"].fraud : finalMap["trade-poh"].normal;
    } else if (type === "life-sensor") {
      result = simChecked ? finalMap["life-sensor"].danger : finalMap["life-sensor"].normal;
    } else if (type === "will-smartcontract") {
      result = simChecked ? finalMap["will-smartcontract"].death : finalMap["will-smartcontract"].alive;
    } else if (type === "drive-telemetry") {
      result = simChecked ? finalMap["drive-telemetry"].crash : finalMap["drive-telemetry"].normal;
    }

    setSimOutput(prev => [...prev, ...result]);
  };

  return (
    <div className="app-container">
      {/* Premium Header/Navbar */}
      <header className="navbar">
        <div className="logo-section">
          <div className="logo-icon">I</div>
          <div className="logo-text">
            <span className="logo-title">Ilham (일함)</span>
            <span className="logo-sub">Human Proof Ecosystem</span>
          </div>
        </div>
        <div className="nav-links">
          <span className="domain-badge">
            <Globe size={14} style={{ display: "inline", marginRight: "6px", verticalAlign: "middle" }} />
            ilham.kr
          </span>
        </div>
      </header>

      {/* Futuristic Hero Section */}
      <section className="hero">
        <div className="hero-eyebrow">
          <Sparkles size={14} />
          Inspiration, Human Proof infrastructure
        </div>
        <h1>
          AI 시대에 인간이 정당하게 일함을 증명하고,<br />
          인간 고유의 영감을 지킨다
        </h1>
        <p className="lead">
          우리가 정의한 '인간과 콘텐츠의 신뢰 인프라'라는 Ilham의 브랜딩 정체성(일함, Inspiration, Human Proof)을 바탕으로,<br />
          OmniOne DID 블록체인과 고신뢰 AI 모델이 융합된 <strong>IlhamSnap</strong> 하부 서비스 13대 패밀리 브랜드 쇼케이스입니다.
        </p>
      </section>

      {/* Interactive Ecosystem Node Visualizer */}
      <section className="ecosystem-section">
        <h2 style={{ fontSize: "24px", fontWeight: "800", marginBottom: "8px" }}>IlhamSnap Ecosystem Network Map</h2>
        <p style={{ color: "var(--text-muted)", fontSize: "14px", marginBottom: "30px" }}>
          일상의 모든 신뢰가 필요한 순간에 적용되는 Ilham 인프라. 하부 노드를 클릭해 사업계획서와 라이브 시뮬레이션을 탐색하세요.
        </p>
        <div className="ecosystem-visualizer">
          <div className="eco-center">
            <h3>IlhamSnap Infra</h3>
            <p>OmniOne DID & AI Trust Layer</p>
          </div>
          
          <div className="eco-grid">
            {products.map((p) => {
              const isActive = hoveredNodeId === p.id;
              return (
                <div
                  key={p.id}
                  className={`eco-node ${isActive ? "active-node" : ""}`}
                  onMouseEnter={() => setHoveredNodeId(p.id)}
                  onMouseLeave={() => setHoveredNodeId(null)}
                  onClick={() => handleNodeClick(p.id)}
                >
                  <div style={{ color: isActive ? "var(--secondary)" : "var(--primary)", marginBottom: "6px", display: "grid", placeItems: "center" }}>
                    <IconComponent name={p.iconName} size={18} />
                  </div>
                  <div>{p.name}</div>
                  <div style={{ fontSize: "9px", opacity: 0.7, marginTop: "2px" }}>{p.nameKr}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Filter Hub & Search */}
      <div className="main-content">
        <div className="filter-bar">
          <div className="tabs">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`tab-btn ${selectedCategory === "all" ? "active-tab" : ""}`}
            >
              전체 보기
            </button>
            <button
              onClick={() => setSelectedCategory("finance")}
              className={`tab-btn ${selectedCategory === "finance" ? "active-tab" : ""}`}
            >
              금융 & 계약 신뢰
            </button>
            <button
              onClick={() => setSelectedCategory("care")}
              className={`tab-btn ${selectedCategory === "care" ? "active-tab" : ""}`}
            >
              안전 & 노인 돌봄
            </button>
            <button
              onClick={() => setSelectedCategory("auth")}
              className={`tab-btn ${selectedCategory === "auth" ? "active-tab" : ""}`}
            >
              신원 & 자격 검증
            </button>
          </div>

          <div className="search-container">
            <Search className="search-icon" />
            <input
              type="text"
              placeholder="제품명, 기능, 키워드 검색..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
        </div>

        {/* 13 Product Grid */}
        <div className="products-grid">
          {filteredProducts.map((p) => (
            <div
              key={p.id}
              className="product-card"
              onMouseEnter={() => setHoveredNodeId(p.id)}
              onMouseLeave={() => setHoveredNodeId(null)}
              onClick={() => setSelectedProduct(p)}
            >
              <div className="card-head">
                <div className="card-icon-box">
                  <IconComponent name={p.iconName} size={24} />
                </div>
                <span className={`card-badge cat-${p.category}`}>
                  {p.category === "finance" ? "금융 & 계약" : p.category === "care" ? "안전 & 돌봄" : "신원 & 검증"}
                </span>
              </div>

              <div className="card-title-group">
                <div className="card-name">{p.name}</div>
                <div className="card-name-kr">{p.nameKr}</div>
              </div>

              <div className="card-original-title">
                <Info size={12} style={{ display: "inline", marginRight: "4px", verticalAlign: "middle" }} />
                {p.originalTitle}
              </div>

              <div className="card-desc">
                <div style={{ color: "#ef4444", fontSize: "12px", fontWeight: "bold", marginBottom: "4px" }}>문제점</div>
                <p style={{ fontSize: "13px", color: "#d1d5db", marginBottom: "8px" }}>{p.problem}</p>
                
                <div style={{ color: "#10b981", fontSize: "12px", fontWeight: "bold", marginBottom: "4px" }}>해결책</div>
                <p style={{ fontSize: "13px", color: "#d1d5db" }}>{p.solution}</p>
              </div>

              <div className="card-ai-features">
                {p.aiFeatures.slice(0, 3).map((f, i) => (
                  <span key={i} className="ai-chip">🤖 {f}</span>
                ))}
                {p.aiFeatures.length > 3 && <span className="ai-chip">+{p.aiFeatures.length - 3}</span>}
              </div>

              <div className="card-footer">
                <span className="card-award">
                  {p.award ? p.award.split(" ")[0] + " " + p.award.replace(/^[^\s]+\s/, "").slice(0,18) + "..." : "💡 혁신 서비스 솔루션"}
                </span>
                
                <span className="card-action-link">
                  사업계획서 & 데모
                  <ArrowRight />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Split-screen Business Plan & Simulator Modal Reader */}
      {selectedProduct && (
        <div className="modal-overlay" onClick={() => setSelectedProduct(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setSelectedProduct(null)}>
              <X size={20} />
            </button>

            {/* Left side: Business Plan */}
            <div className="modal-left">
              <div className="plan-header">
                <span className="plan-eyebrow">
                  {selectedProduct.category === "finance" ? "Finance & Legal Trust" : selectedProduct.category === "care" ? "Daily Safety & Care" : "Identity & Authentication"}
                </span>
                <div className="plan-title">{selectedProduct.name}</div>
                <div className="plan-subtitle">{selectedProduct.nameKr} | {selectedProduct.originalTitle}</div>
                
                {selectedProduct.award && (
                  <div className="plan-award-badge">
                    <Award size={14} />
                    {selectedProduct.award}
                  </div>
                )}
              </div>

              <div className="quick-callouts">
                <div className="callout-box problem">
                  <h4>기존의 고질적 문제 (Problem)</h4>
                  <p>{selectedProduct.problem}</p>
                </div>
                <div className="callout-box solution">
                  <h4>Ilham의 혁신 해결책 (Solution)</h4>
                  <p>{selectedProduct.solution}</p>
                </div>
              </div>

              <div className="markdown-body">
                {renderPlanMarkdown(selectedProduct.fullPlan)}
              </div>
            </div>

            {/* Right side: Live Custom Interactive Simulator */}
            <div className="modal-right">
              <div className="simulator-header">
                <span className="sim-badge">AI + DID Real-Time Simulation</span>
                <div className="simulator-title">{selectedProduct.name} Demo</div>
                <p className="simulator-desc">
                  OmniOne DID 자격증명(VC) 발행 및 AI 보안 계층의 상호작용 메커니즘을 테스트합니다.
                </p>
              </div>

              <div className="sim-viewport">
                {/* Specific Simulator Widget rendering based on Product's demoType */}
                
                {/* 1. IlhamSign Proxy */}
                {selectedProduct.demoType === "sign-proxy" && (
                  <div className="scanner-container">
                    <div style={{ color: "#fff", fontSize: "13px", fontWeight: "bold", textAlign: "center" }}>
                      계약 체결을 위해 대리 서명(Sign)을 완료해 주세요.
                    </div>
                    <div className="signature-box" style={{ background: "#020617" }}>
                      <canvas ref={canvasRef} width={300} height={150} style={{ width: "100%", height: "100%" }} />
                      {simState === "idle" && (
                        <div style={{ pointerEvents: "none", color: "var(--text-muted)", fontSize: "12px", display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
                          <FileSignature size={24} color="var(--primary)" />
                          서명이 준비되었습니다.
                        </div>
                      )}
                    </div>
                    <div className="sim-hud">
                      <div className="hud-row">
                        <span className="hud-label">위임자 대리인 권한 VC:</span>
                        <span className="hud-val success">정상 승인</span>
                      </div>
                      <div className="hud-row">
                        <span className="hud-label">계약 조항 AI 진위:</span>
                        <span className="hud-val success">위험 조항 0건</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. IlhamFace */}
                {selectedProduct.demoType === "face-verify" && (
                  <div className="scanner-container" style={{ width: "100%" }}>
                    <div className={`webcam-mock ${simState === "running" ? "scanning" : ""}`}>
                      <div className="pulse-indicator" />
                      <div className="scan-line" />
                      <UserCheck size={48} color={simState === "success" ? "var(--primary)" : "var(--text-muted)"} />
                      <div className="webcam-overlay-text">
                        <span>LIVE WEBCAM VIEW</span>
                        <span>[FPS: 30 / 1080p]</span>
                      </div>
                    </div>
                    
                    <div className="sim-hud">
                      <div className="hud-row">
                        <span className="hud-label">딥페이크/우회 의심도:</span>
                        <span className={`hud-val ${simState === "success" ? "success" : "warning"}`}>
                          {simState === "success" ? "0.01% (안전)" : "대기 중..."}
                        </span>
                      </div>
                      <div className="hud-row">
                        <span className="hud-label">안면 생존(Liveness):</span>
                        <span className={`hud-val ${simState === "success" ? "success" : "warning"}`}>
                          {simState === "success" ? "99.98% 일치 (진짜인간)" : "대기 중..."}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* 3. IlhamBound Wallet */}
                {selectedProduct.demoType === "bound-wallet" && (
                  <div className="phone-mock">
                    <div className="phone-screen">
                      <div className="phone-header">
                        <span>OmniOne Carrier</span>
                        <span>10:28 AM</span>
                      </div>
                      <div className="phone-wallet-title">Ilham Bound Wallet</div>
                      
                      {simState === "success" ? (
                        <div className="wallet-card" style={{ marginTop: "20px", display: "flex", flexDirection: "column", height: "180px", justifyContent: "space-between" }}>
                          <div>
                            <div className="wallet-card-chip" />
                            <div style={{ fontSize: "11px", fontWeight: "bold" }}>E-9 FOREIGN WORKER DID VC</div>
                            <div style={{ fontSize: "8px", opacity: 0.8, marginTop: "4px" }}>Status: 合法 체류 중 (출입국인증)</div>
                          </div>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end" }}>
                            <div style={{ fontSize: "9px" }}>NAME: SAM SMITH</div>
                            <Check size={14} color="var(--primary)" />
                          </div>
                        </div>
                      ) : (
                        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "80%", color: "var(--text-muted)", gap: "10px" }}>
                          <Wallet size={36} />
                          <span style={{ fontSize: "11px" }}>지갑 자격증명이 비어있습니다.</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* 4. IlhamCare Proxy */}
                {selectedProduct.demoType === "care-proxy" && (
                  <div className="scanner-container">
                    <div className="sim-hud" style={{ background: "rgba(16, 185, 129, 0.03)" }}>
                      <div style={{ fontSize: "12px", fontWeight: "bold", color: "#fff", marginBottom: "8px" }}>AI 복잡 수술 동의서 핵심 요약:</div>
                      <p style={{ fontSize: "11px", color: "var(--text-muted)", lineHeight: "1.5" }}>
                        1. 수술명: 관상동맥 우회술 (부작용 최소화 특수 기법 적용)<br />
                        2. 소요 예정 시간: 약 3시간 | 전신 마취 동의 동반<br />
                        3. 보호자 연대 책임 범위: 입원 및 회복 절차 대리
                      </p>
                    </div>
                    
                    <div className="sim-hud" style={{ marginTop: "10px" }}>
                      <div className="hud-row">
                        <span className="hud-label">가족관계 증명 ZKP:</span>
                        <span className={`hud-val ${simState === "success" ? "success" : "warning"}`}>
                          {simState === "success" ? "부부 관계 검증 완료 (주민번호 가림)" : "조회 전"}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* 5. IlhamTrade */}
                {selectedProduct.demoType === "trade-poh" && (
                  <div className="scanner-container">
                    <label style={{ display: "flex", gap: "8px", alignItems: "center", fontSize: "12px", color: "var(--text-muted)", marginBottom: "8px", cursor: "pointer" }}>
                      <input 
                        type="checkbox" 
                        checked={simChecked} 
                        onChange={(e) => setSimChecked(e.target.checked)} 
                        style={{ accentColor: "var(--primary)" }}
                      />
                      <span>[테스트] 악의적 매크로 사기꾼 봇(Bot) 우회 접속 시도</span>
                    </label>

                    <div className="sim-hud">
                      <div style={{ textAlign: "center", padding: "16px 0" }}>
                        <div style={{ fontSize: "12px", color: "var(--text-muted)" }}>실명 DID 인간 인증 상태</div>
                        <div style={{ fontSize: "28px", fontWeight: 900, color: simState === "success" ? (simChecked ? "#ef4444" : "var(--primary)") : "#fff", marginTop: "6px" }}>
                          {simState === "success" ? (simChecked ? "BLOCKED" : "VERIFIED HUMAN") : "STANDBY"}
                        </div>
                        <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "4px" }}>
                          {simState === "success" ? (simChecked ? "매크로 시빌 공격 의심 차단" : "1인 1계정 실제 생존인물 확인") : "본인 증명을 시작하세요."}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 6. IlhamLife */}
                {selectedProduct.demoType === "life-sensor" && (
                  <div className="scanner-container">
                    <label style={{ display: "flex", gap: "8px", alignItems: "center", fontSize: "12px", color: "var(--text-muted)", marginBottom: "8px", cursor: "pointer" }}>
                      <input 
                        type="checkbox" 
                        checked={simChecked} 
                        onChange={(e) => setSimChecked(e.target.checked)} 
                        style={{ accentColor: "var(--primary)" }}
                      />
                      <span>[테스트] 독거노인 행동 이상 상태 (12시간 무움직임)</span>
                    </label>

                    <div className="iot-grid">
                      <div className={`iot-cell ${simState === "success" && simChecked ? "alerting" : ""}`}>
                        <Activity className="iot-icon" size={16} />
                        <div className="iot-status">레이더 센서</div>
                        <div style={{ fontSize: "10px", fontWeight: "bold" }}>
                          {simState === "success" ? (simChecked ? "활동 감지 전무" : "정상 호흡") : "대기"}
                        </div>
                      </div>
                      <div className={`iot-cell ${simState === "success" && simChecked ? "alerting" : ""}`}>
                        <Tv className="iot-icon" size={16} />
                        <div className="iot-status">스마트 TV 계량</div>
                        <div style={{ fontSize: "10px", fontWeight: "bold" }}>
                          {simState === "success" ? (simChecked ? "전력량 0W" : "사용 중") : "대기"}
                        </div>
                      </div>
                      <div className={`iot-cell ${simState === "success" && simChecked ? "alerting" : ""}`}>
                        <Smartphone className="iot-icon" size={16} />
                        <div className="iot-status">반려로봇 터치</div>
                        <div style={{ fontSize: "10px", fontWeight: "bold" }}>
                          {simState === "success" ? (simChecked ? "반응 없음" : "10분 전 터치") : "대기"}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 7. IlhamWill */}
                {selectedProduct.demoType === "will-smartcontract" && (
                  <div className="scanner-container">
                    <label style={{ display: "flex", gap: "8px", alignItems: "center", fontSize: "12px", color: "var(--text-muted)", marginBottom: "8px", cursor: "pointer" }}>
                      <input 
                        type="checkbox" 
                        checked={simChecked} 
                        onChange={(e) => setSimChecked(e.target.checked)} 
                        style={{ accentColor: "var(--primary)" }}
                      />
                      <span>[정부 오라클] 피유언자 행안부 사망신고 API에 기록 승인</span>
                    </label>

                    <div className="sim-hud" style={{ textAlign: "center" }}>
                      <Lock size={32} color={simState === "success" && simChecked ? "var(--primary)" : "var(--secondary)"} style={{ marginBottom: "8px" }} />
                      <div style={{ fontSize: "12px", color: "var(--text-muted)" }}>블록체인 상속 조건부 스마트 계약 상태</div>
                      <div style={{ fontSize: "16px", fontWeight: "bold", color: "#fff", marginTop: "6px" }}>
                        {simState === "success" ? (simChecked ? "🔓 봉인 해제 & 상속 완료 (10.5 ETH)" : "🔒 유언장 잠김 (피유언자 생존 상태)") : "대기 상태"}
                      </div>
                    </div>
                  </div>
                )}

                {/* 8. IlhamRescue */}
                {selectedProduct.demoType === "rescue-scanner" && (
                  <div className="scanner-container">
                    <div style={{ width: "100%", height: "130px", background: "rgba(255,255,255,0.02)", border: "1px solid var(--border-color)", borderRadius: "12px", display: "grid", placeItems: "center" }}>
                      <Code size={40} className={simState === "running" ? "spinner" : ""} color="var(--primary)" />
                      <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>
                        {simState === "success" ? "Forensic DNA/X-Ray Match Found" : "재난 대응 멀티모달 매칭기 대기"}
                      </span>
                    </div>
                    <div className="sim-hud">
                      <div className="hud-row">
                        <span className="hud-label">인터폴 DVI 매칭 신뢰도:</span>
                        <span className={`hud-val ${simState === "success" ? "success" : ""}`}>
                          {simState === "success" ? "99.98% (일치 확인)" : "대기 중"}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* 9. IlhamFolio */}
                {selectedProduct.demoType === "folio-degree" && (
                  <div className="scanner-container">
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "10px" }}>
                      <GraduationCap size={44} color="var(--primary)" style={{ marginBottom: "10px" }} />
                      <div style={{ fontSize: "14px", fontWeight: "bold", color: "#fff" }}>서강대학교 블록체인 학위증</div>
                      <div style={{ fontSize: "10px", color: "var(--text-muted)", marginTop: "4px" }}>컴퓨터공학과 학위 수여</div>
                    </div>
                    <div className="sim-hud">
                      <div className="hud-row">
                        <span className="hud-label">성적 검증 (ZKP 가림 적용):</span>
                        <span className="hud-val success">PASS (A학점 이상만 노출)</span>
                      </div>
                      <div className="hud-row">
                        <span className="hud-label">크립토 해시 증명:</span>
                        <span className="hud-val success" style={{ fontSize: "9px", fontFamily: "monospace" }}>0x18c3...f5b8</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* 10. IlhamVow */}
                {selectedProduct.demoType === "vow-checker" && (
                  <div className="scanner-container">
                    <div style={{ fontSize: "11px", color: "var(--text-muted)", marginBottom: "6px" }}>테스트해 볼 대선 후보 공약집:</div>
                    <select 
                      style={{ background: "#111827", border: "1px solid var(--border-color)", padding: "10px", borderRadius: "8px", color: "#fff", fontSize: "12px", outline: "none" }}
                      value={simInput1}
                      onChange={(e) => setSimInput1(e.target.value)}
                    >
                      <option value="">-- 공약을 선택해 주세요 --</option>
                      <option value="p1">모든 청년에게 조건 없이 1인당 1억 원 무이자 대출 지원</option>
                      <option value="p2">친환경 항만 자율 해양 구조대 12대 도입 운영</option>
                    </select>

                    <div className="sim-hud" style={{ marginTop: "10px" }}>
                      <div className="hud-row">
                        <span className="hud-label">포퓰리즘 예산 위험도:</span>
                        <span className={`hud-val ${simState === "success" ? (simInput1 === "p1" ? "error" : "success") : ""}`}>
                          {simState === "success" ? (simInput1 === "p1" ? "🚨 극도 위험 (재정 파탄)" : "💚 안전 (예산 적합)") : "대기 중"}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* 11. IlhamPass Site */}
                {selectedProduct.demoType === "pass-site" && (
                  <div className="scanner-container">
                    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                      <div className="webcam-mock" style={{ height: "140px" }}>
                        <Shield size={36} color="var(--primary)" />
                      </div>
                      <div className="sim-hud">
                        <div className="hud-row">
                          <span className="hud-label">안전 장비 착용 여부:</span>
                          <span className="hud-val success">안전모 착용 완료</span>
                        </div>
                        <div className="hud-row">
                          <span className="hud-label">안전교육 이수 VC:</span>
                          <span className="hud-val success">이수 완료 (유효)</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 12. IlhamPet */}
                {selectedProduct.demoType === "pet-nose" && (
                  <div className="scanner-container">
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
                      <div style={{ width: "120px", height: "120px", borderRadius: "50%", background: "#111827", border: "2px solid var(--primary)", display: "grid", placeItems: "center" }}>
                        <Heart size={36} color="var(--secondary)" />
                      </div>
                      <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>반려동물 AI 코 주름(비문) 스캔 모드</span>
                    </div>
                    <div className="sim-hud">
                      <div className="hud-row">
                        <span className="hud-label">개체 일치도 점수:</span>
                        <span className={`hud-val ${simState === "success" ? "success" : ""}`}>
                          {simState === "success" ? "99.85% (일치)" : "스캔 전"}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* 13. IlhamDrive */}
                {selectedProduct.demoType === "drive-telemetry" && (
                  <div className="scanner-container">
                    <label style={{ display: "flex", gap: "8px", alignItems: "center", fontSize: "12px", color: "var(--text-muted)", marginBottom: "8px", cursor: "pointer" }}>
                      <input 
                        type="checkbox" 
                        checked={simChecked} 
                        onChange={(e) => setSimChecked(e.target.checked)} 
                        style={{ accentColor: "var(--primary)" }}
                      />
                      <span>[시나리오] 주행 중 후방 충돌 교통사고 강제 충격 유발</span>
                    </label>

                    <div className="sim-hud">
                      <div className="hud-row">
                        <span className="hud-label">실시간 주행 속도:</span>
                        <span className="hud-val">{simState === "success" && simChecked ? "0 km/h" : "75 km/h"}</span>
                      </div>
                      <div className="hud-row">
                        <span className="hud-label">3축 충격 센서 G-Force:</span>
                        <span className={`hud-val ${simState === "success" && simChecked ? "error" : "success"}`}>
                          {simState === "success" && simChecked ? "🚨 8.5G (대형충격)" : "0.02G (안전)"}
                        </span>
                      </div>
                      <div className="hud-row">
                        <span className="hud-label">블록체인 타임스탬프 원장 봉인:</span>
                        <span className={`hud-val ${simState === "success" && simChecked ? "success" : "warning"}`}>
                          {simState === "success" && simChecked ? "봉인 완료" : "주행 중"}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* LOGS OUTPUT PANELS (Rendered for all products) */}
                <div style={{ width: "100%", height: "130px", background: "#010409", border: "1px solid rgba(255,255,255,0.05)", borderRadius: "10px", marginTop: "20px", padding: "10px", overflowY: "auto", fontFamily: "monospace", fontSize: "11px", display: "flex", flexDirection: "column", gap: "4px" }}>
                  {simOutput.length === 0 ? (
                    <div style={{ color: "var(--text-muted)", textAlign: "center", marginTop: "40px" }}>
                      시뮬레이터를 가동하면 AI+DID 로그가 이곳에 출력됩니다.
                    </div>
                  ) : (
                    simOutput.map((log, idx) => {
                      const isInfo = log.includes("[INFO]");
                      const isSuccess = log.includes("🎉") || log.includes("[성공]") || log.includes("✅") || log.includes("💚") || log.includes("🔓");
                      const isWarning = log.includes("🚨") || log.includes("💥") || log.includes("❌") || log.includes("🚨") || log.includes("🚫");
                      
                      let color = "#fff";
                      if (isInfo) color = "var(--text-muted)";
                      else if (isSuccess) color = "var(--primary)";
                      else if (isWarning) color = "#ef4444";

                      return (
                        <div key={idx} style={{ color }}>
                          {log}
                        </div>
                      );
                    })
                  )}
                </div>

                {simState === "running" && (
                  <div style={{ width: "100%", marginTop: "14px" }}>
                    <div style={{ height: "4px", background: "rgba(255,255,255,0.05)", borderRadius: "2px", overflow: "hidden" }}>
                      <div style={{ height: "100%", background: "var(--primary)", width: `${simProgress}%`, transition: "width 0.2s" }} />
                    </div>
                    <div style={{ textAlign: "right", fontSize: "10px", color: "var(--text-muted)", marginTop: "4px" }}>
                      {simProgress}% 완료
                    </div>
                  </div>
                )}
              </div>

              <div className="sim-actions">
                <button 
                  className="btn btn-secondary" 
                  disabled={simState === "running"}
                  onClick={() => {
                    setSimState("idle");
                    setSimOutput([]);
                    setSimProgress(0);
                    if (selectedProduct.demoType === "sign-proxy" && canvasRef.current) {
                      const ctx = canvasRef.current.getContext("2d");
                      if (ctx) ctx.clearRect(0,0,300,150);
                    }
                  }}
                >
                  <RefreshCw size={14} />
                  초기화
                </button>
                <button 
                  className="btn" 
                  disabled={simState === "running" || (selectedProduct.demoType === "vow-checker" && !simInput1)} 
                  onClick={runSimulator}
                >
                  <Play size={14} />
                  보안 레이어 가동
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Premium Corporate Footer */}
      <footer className="brand-footer">
        <div className="footer-logo">
          <div className="footer-logo-icon">I</div>
          <span className="footer-logo-title">Ilham (일함)</span>
        </div>
        <p className="footer-text">
          AI 시대에 인간이 정당하게 일함(Ilham)을 증명하고, 인간 고유의 영감(Ilham)을 지킨다.<br />
          OmniOne DID 블록체인 & 고신뢰 인공지능 융합 브랜드 쇼케이스 | 도메인 공식 주소: ilham.kr
        </p>
        <div className="footer-links">
          <a href="#" onClick={(e) => { e.preventDefault(); alert("준비 중인 서비스입니다."); }}>개인정보처리방침</a>
          <a href="#" onClick={(e) => { e.preventDefault(); alert("준비 중인 서비스입니다."); }}>이용약관</a>
          <a href="#" onClick={(e) => { e.preventDefault(); alert("준비 중인 서비스입니다."); }}>고객센터</a>
        </div>
      </footer>
    </div>
  );
}
