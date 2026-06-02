export interface Product {
  id: number;
  name: string;
  nameKr: string;
  category: "finance" | "care" | "auth";
  iconName: string;
  demoType: string;
  originalTitle: { en: string; ko: string };
  problem: { en: string; ko: string };
  solution: { en: string; ko: string };
  aiFeatures: { en: string[]; ko: string[] };
  award?: { en: string; ko: string };
  fullPlan: { en: string; ko: string };
}

export const productsData: Product[] = [
  {
    id: 1,
    name: "IlhamSign Proxy",
    nameKr: "일함사인 프록시",
    category: "finance",
    iconName: "FileSignature",
    demoType: "sign-proxy",
    originalTitle: {
      en: "AI Proxy Contract Fraud Prevention System",
      ko: "AI 대리계약 사기 방지 시스템"
    },
    problem: {
      en: "Explosive increase in contract fraud targeting the elderly and double-contract scams by unauthorized agents.",
      ko: "고령층 계약 사기 및 무권대리인에 의한 이중계약 사기 폭증."
    },
    solution: {
      en: "Mobile ID + DID + AI contract analysis and real-time remote video confirmation of principal's intent.",
      ko: "모바일 신분증 + DID + AI 계약 분석 및 실시간 화상 본인의사 확인."
    },
    aiFeatures: {
      en: ["Risk Clause Detection", "Voice Explanation Summary", "Simultaneous Family Verification", "Real-Time Consent Check", "Liveness Detection Face Recognition"],
      ko: ["위험 조항 탐지", "음성 설명 요약", "가족 동시 검증", "실시간 동의 확인", "Liveness Detection 안면 인식"]
    },
    award: {
      en: "🏆 Winner of the 2025 We-Im Service Grand Prize",
      ko: "🏆 2025년 We-Im 서비스 대상 수상작"
    },
    fullPlan: {
      en: `## 1. Core Mechanism and Working Principles

- **Digitization of Proxy Authority via DID (VC)**: When delegating authority to an agent, the delegator (principal) directly issues a digital power of attorney (Verifiable Credential, VC) containing specific contract purposes, validity periods, and amount limits to the agent's DID wallet instead of a paper power of attorney.
- **AI-Based Forgery and Authenticity Verification**: The system analyzes copies of the seal certificate or ID card submitted by the agent using AI vision (OCR) technology and compares them with the Ministry of the Interior and Safety's authenticity verification system in real time, detecting photoshop manipulation or forgery at the micro-pixel level.
- **Real-Time Intent Verification (AI Video Call and Biometric Auth)**: Just before signing the contract, the system places a remote AI video call to the delegator (principal), authenticating their identity using Liveness Detection face recognition, and then receives final confirmation of intent ("Do you agree to delegate this contract to the agent?") via voice recognition and blockchain signature.

## 2. Key Benefits of Platform Adoption

- **Eliminating Unauthorized Proxy and Double Contract Fraud**: Double contract fraud by agents (e.g. building managers deceiving owners with monthly rent contracts while signing deposit-based lease contracts with tenants to embezzle funds) becomes completely impossible.
- **Paperless Operations & Cost Reduction**: Complex, costly analog administrative procedures previously required for proxy contracts, such as issuing seal certificates and notarizing powers of attorney, are replaced by a single mobile wallet app.
- **Tamper-proof Evidence for Legal Disputes**: Since the AI video recording, power of attorney VC, and contract hash values at the time of delegation consent are stored on the blockchain with timestamps, it prevents post-facto legal disputes like claims of "I never delegated."

## 3. Technology and Integration Architecture for Implementation

1. **Delegation Stage**: Principal designates agent and sets delegation conditions in the mobile DID app ➡️ Issue delegation VC to the blockchain
2. **AI Verification Stage**: Agent presents delegation VC at the contract site ➡️ AI automatically screens for contract condition matching (amount, scope)
3. **Final Confirmation Stage**: At the moment of contract signing, the AI oracle system sends an urgent notification to the principal ➡️ Final approval and execution of the smart contract using the principal's biometric authentication (fingerprint/face)`,
      ko: `## 1. 시스템 핵심 메커니즘 및 작동 원리

- **위임 권한의 DID 디지털 자격증명(VC)화**: 위임자(본인)는 대리인에게 권한을 부여할 때, 종이 위임장 대신 '특정 계약 목적, 유효 기간, 금액 제한'이 명시된 디지털 위임장(VC)을 대리인의 DID 지갑으로 직접 발급합니다.
- **AI 기반 위·변조 및 진위 검증**: 대리인이 제출한 본인의 인감증명서나 신분증 사본을 AI 비전(OCR) 기술로 분석하여 행정안전부 진위확인 시스템과 실시간 대조합니다. 포토샵 조작이나 위조 여부를 미세 픽셀 단위로 잡아냅니다.
- **실시간 본인 의사 확인 (AI 챗봇 및 생체인증)**: 계약 체결 직전, 시스템이 원격지에 있는 위임자(본인)에게 AI 화상 전화를 걸어 안면 인식(Liveness Detection)으로 본인을 인증한 뒤, "현재 대리인에게 계약을 위임한 것이 맞습니까?"라는 의사를 음성 인식 및 블록체인 서명으로 최종 확약받습니다.

## 2. 플랫폼 도입의 핵심 이점

- **무권대리 사기 및 이중계약 원천 봉쇄**: 건물 관리인이 집주인에게는 월세 계약을 맺었다고 속이고, 세입자에게는 전세 계약을 맺어 보증금을 가로채는 등의 '대리인 이중 계약 사기'가 완전히 불가능해집니다.
- **종이 서류 프리(Paperless) 및 비용 절감**: 인감증명서 발급, 위임장 공증 등 대리 계약을 위해 필요했던 복잡하고 비용이 드는 아날로그 행정 절차가 모바일 지갑 앱 하나로 대체됩니다.
- **법적 분쟁 시 무결성 증거 제공**: 위임 동의 시점의 AI 화상 기록, 위임장 VC, 계약서의 해시값이 블록체인에 타임스탬프와 함께 기록되므로, 사후에 "위임한 적 없다"고 말을 바꾸는 법적 분쟁을 예방합니다.

## 3. 실제 구현을 위한 기술 및 연동 아키텍처

1. **위임 단계**: 위임자가 모바일 DID 앱에서 대리인 지정 및 위임 조건 설정 ➡️ 블록체인에 위임 VC 발행
2. **AI 검증 단계**: 대리인이 계약 현장에서 위임 VC 제시 ➡️ AI가 계약 조건(금액, 범위) 일치 여부 자동 스크리닝
3. **최종 확약 단계**: 계약 체결 순간, AI 오라클 시스템이 위임자에게 긴급 알림 전송 ➡️ 위임자의 생체 인증(지문/안면)으로 스마트 계약 최종 승인 및 체결`
    }
  },
  {
    id: 2,
    name: "IlhamFace",
    nameKr: "일함페이스",
    category: "auth",
    iconName: "UserCheck",
    demoType: "face-verify",
    originalTitle: {
      en: "AI Interview Real-Name Authentication Platform",
      ko: "AI 면접 실명 인증 플랫폼"
    },
    problem: {
      en: "Surge in proxy interviews and deepfake forgery/bypass attempts during remote recruitment.",
      ko: "비대면 채용 시 대리면접 및 딥페이크 위조/우회 접속 폭증."
    },
    solution: {
      en: "DID-based identity verification + real-time prevention of deepfakes, voice forgery, and GPT proxy answers.",
      ko: "DID 기반 실명 인증 + 실시간 딥페이크/음성위조/GPT 대리응답 차단."
    },
    aiFeatures: {
      en: ["Real-time Deepfake Prevention", "Voice Forgery Bio-analysis", "GPT Proxy Answer Pattern Analysis", "Liveness Detection"],
      ko: ["딥페이크 실시간 차단", "음성 위조 바이오 분석", "GPT 대리응답 패턴 분석", "Liveness Detection"]
    },
    award: {
      en: "🔥 Critical Hiring Security Solution for the AI Era",
      ko: "🔥 AI 시대 핵심 채용 보안 솔루션"
    },
    fullPlan: {
      en: `## 1. Core Mechanism and Working Principles

- **One-time Interview Credential (VC) Issuance**: Candidates complete verification via government mobile ID or financial DID and receive a one-time 'AI Interview Qualification Verifiable Credential (VC)' valid only for the specific interview.
- **Zero-Knowledge Proof (ZKP) Real-name Check**: Candidates do not send resident registration numbers or original face data when logging into the AI interview system. ZKP ensures only a "YES (Matched)" validation value is sent to the hiring system, protecting privacy.
- **Biometric Liveness Detection Integration**: Just before and during the interview, the AI continuously monitors blinking, micro-expressions, and bloodstream responses to block bypass attempts using photos, monitors, or deepfakes.

## 2. Key Benefits for the Hiring Ecosystem

- **Eliminating Proxy Exams & Cheating**: Prevents proxy candidates from taking interviews, coding tests, or exams, and blocks helpers assisting behind the screen.
- **Eliminating Privacy Risks for Enterprises**: Companies don't need to store sensitive video files, voice files, or registration documents directly on their servers, reducing compliance risks.
- **Securing Data Sovereignty for Candidates**: Prevents candidate biometric data from being reused for AI model training without consent, confining usage to one-time recruitment verification.

## 3. Technology and Integration Architecture Flow

1. **Job Posting & Integration**: Applicant Tracking System (ATS) provides a DID integration link for candidates.
2. **Wallet Verification**: Candidate submits the interview VC via their mobile DID wallet.
3. **Continuous AI Monitoring**: AI captures webcam frames during the interview to cross-verify biometric features with the original DID registration on the local device.
4. **Results Recorded on Blockchain**: Timestamps and verification logs are recorded to prevent post-interview manipulation.`,
      ko: `## 1. 시스템 핵심 메커니즘 및 작동 원리

- **일회성 면접 자격증명(VC) 발급**: 구직자는 정부 모바일 신분증이나 금융 DID를 통해 본인 인증을 완료한 후, 해당 면접 전형에만 유효한 'AI 면접 응시 자격증명(Verifiable Credential)'을 발급받아 디지털 지갑에 저장합니다.
- **영지식 증명(ZKP) 기반 실명 확인**: AI 면접 시스템에 로그인할 때 주민등록번호나 얼굴 원본 데이터를 전송하지 않습니다. 영지식 증명을 통해 "이 응시자가 서류 전형을 통과한 홍길동이 맞는가?"라는 질문에 "YES(일치함)"라는 블록체인 검증값만 전달하여 개인정보 유출을 원천 차단합니다.
- **안면 바이오 센싱(Liveness Detection) 결합**: 면접 시작 직전 및 진행 도중, AI가 응시자의 눈깜박임, 미세한 표정 변화, 혈류 반응을 실시간 분석(Liveness Test)하여 사진·모니터 화면·딥페이크를 이용한 우회 접속을 실시간으로 차단합니다.

## 2. 채용 생태계에 주는 핵심 이점

- **대리 시험 및 부정행위 원천 봉쇄**: AI 역량 검사나 코딩 테스트, 화상 면접 시 대리인이 대신 시험을 치르거나 화면 뒤에서 조력자가 도와주는 부정행위를 입구 단계부터 실시간 모니터링 단계까지 완전히 차단합니다.
- **기업의 개인정보 보호 리스크 해소**: 기업은 채용 과정에서 구직자의 얼굴 영상, 음성 파일, 주민등록등본 등 유출 시 치명적인 민감 정보를 직접 보유할 필요가 없어, 개인정보보호법 위반 리스크와 보안 인프라 구축 비용을 획기적으로 줄입니다.
- **구직자의 데이터 주권 확보**: 내 얼굴 데이터와 목소리가 기업 서버나 AI 학습 데이터로 무단 활용되는 것을 방지하고, 오직 채용 인증 목적으로만 일회성으로 사용되도록 통제할 수 있습니다.

## 3. 실제 구현을 위한 아키텍처 연동 흐름

1. **채용 공고 및 연동**: 기업 채용 시스템(ATS)이 AI 면접 응시자용 DID 연동 링크 제공
2. **지갑 인증**: 구직자가 모바일 DID 지갑을 통해 본인 확인 및 면접용 VC 제출
3. **AI 상시 모니터링**: 면접 중 AI가 웹캠을 통해 응시자의 안면 특징점을 실시간 추출, 최초 DID 등록 데이터와 일치하는지 로컬 환경에서 대조 교차 검증
4. **결과 블록체인 기록**: 면접이 정상적으로 완료되었다는 타임스탬프와 인증 로그를 블록체인에 기록하여 사후 조작 방지`
    }
  },
  {
    id: 3,
    name: "IlhamBound Wallet",
    nameKr: "일함바운드 월렛",
    category: "finance",
    iconName: "Wallet",
    demoType: "bound-wallet",
    originalTitle: {
      en: "Foreign Worker DID Contract Wallet",
      ko: "외국인 노동자 DID 계약지갑"
    },
    problem: {
      en: "Forgery of foreign workers' employment contracts, visa fraud, and unpaid wage issues.",
      ko: "외국인 근로자의 근로계약 위변조, 비자 사기 및 임금 체불 문제."
    },
    solution: {
      en: "Store employment contracts, wage slips, and visa status in DID (VC) with multilingual AI support.",
      ko: "근로계약, 임금명세, 비자 상태를 DID(VC)로 저장하고 다국어 AI 지원."
    },
    aiFeatures: {
      en: ["Real-time Multilingual Translation", "Toxic Clause & Risk Summaries", "Unpaid Wage Pattern Alert", "Pre-expiration Visa Notification"],
      ko: ["실시간 다국어 번역", "독소조항 및 위험 요약", "임금 체불 패턴 경고", "비자 만료 사전 알림"]
    },
    award: {
      en: "🌏 Global Human Rights & Labor Fintech Standard",
      ko: "🌏 글로벌 인권 & 노동 핀테크 표준"
    },
    fullPlan: {
      en: `## 1. Key Implemented Features (4 Credentials in the Wallet)

Foreign workers can verify all their legal and economic identities using a single mobile wallet app (Verifiable Credentials, VCs).

- **Mobile ID & Visa (E-9, E-7, etc.) Verification**: Real-time integration with Ministry of Justice immigration data verifies visa status and expiration dates, preventing illegal stay risks.
- **Multilingual Smart Labor Contract**: Standard employment contracts from the Ministry of Employment and Labor are translated and signed inside the wallet, recorded permanently on the blockchain.
- **Salary Account & Remittance Integration**: Instantly opens legal mobile salary accounts and links overseas remittance services using DID authentication for foreign workers.
- **Attendance & Career Proof**: Commutes and working histories are accumulated to serve as official career credentials for visa extensions or career shifts.

## 2. Expected Benefits for Employers and Workers

| Division | Foreign Workers | Domestic Employers (Farms/SMEs) |
|---|---|---|
| **Contract & ID** | Prevents toxic clauses or double-contract fraud | Real-time validation of legal visa status without visiting immigration office |
| **Wage & Finance** | Prevents unpaid wages based on blockchain evidence | Wage payments are clearly recorded to prevent labor disputes |
| **Admin Ease** | Sign in native language & access financial infrastructure | Nullifies complex paper admin and documentation processes |

## 3. Technology and Policy Challenges

- **Real-time Gov Integration**: Real-time synchronization of visa data from the Ministry of Justice and employment permits from the Ministry of Employment and Labor with the DID blockchain.
- **Privacy via Zero-Knowledge Proof (ZKP)**: During checks, sensitive data like passport numbers or addresses are hidden, showing only "Legally residing and employed (YES/NO)".
- **Smart Contract Remittance**: Requires regulatory sandbox compliance for secure, low-fee blockchain-based micro-remittances.`,
      ko: `## 1. 핵심 구현 기능 (지갑에 담기는 4대 자격증명)

외국인 근로자는 스마트폰 지갑 앱 하나로 자신의 모든 법적·경제적 신분을 증명(Verifiable Credential, VC)합니다.

- **모바일 신원 및 비자(E-9, E-7 등) 인증**: 법무부 출입국 데이터를 연동하여 체류 자격과 만료일을 실시간 증명합니다. 불법 체류 리스크를 예방합니다.
- **다국어 스마트 근로 계약**: 고용노동부 표준근로계약서를 기반으로 번역된 계약서를 지갑 내에서 체결합니다. 이 계약 조건은 블록체인에 기록되어 사후 변조가 불가능합니다.
- **급여 계좌 및 송금 연동**: 국내 환경에서 계좌 개설이 어려운 외국인들을 위해, DID 신원인증으로 합법적인 모바일 급여 계좌를 즉시 발급하고 해외 송금 서비스를 연결합니다.
- **근태 및 경력 증명**: 출퇴근 기록과 근무 이력을 블록체인에 누적하여, 추후 비자 연장이나 이직 시 공식 경력증명서로 활용합니다.

## 2. 고용주와 외국인 노동자의 기대 효과

| 구분 | 외국인 노동자 (근로자) | 국내 고용주 (기업·농가) |
|---|---|---|
| **계약·신원** | 독소 조항이나 이중 계약서 사기 방지 | 출입국사무소 방문 없이 합법 체류 여부 실시간 검증 |
| **임금·금융** | 블록체인 증거 기반으로 임금 체불 원천 예방 | 급여 지급 내역이 명확히 기록되어 노무 분쟁 방지 |
| **행정 편의** | 자국어로 편하게 계약하고 금융 인프라 즉시 이용 | 복잡한 외국인 고용 행정 절차 및 서류 작업 무력화 |

## 3. 주요 기술적·제도적 해결 과제 (맹점방지)

- **정부 시스템(오라클) 실시간 연동**: 법무부(하이코리아)의 비자 상태 정보와 고용노동부의 고용 허가 데이터가 DID 블록체인 네트워크와 실시간으로 동기화되어야 유효성을 보장할 수 있습니다.
- **영지식 증명(ZKP)을 통한 프라이버시 보호**: 불심검문이나 단순 신원 확인 시, 여권번호나 주소 등 민감한 개인정보는 노출하지 않고 '현재 합법적으로 체류 및 취업 중인 인원임(YES/NO)'만 증명하여 인권을 보호합니다.
- **스마트 계약 기반의 소액 해외 송금**: 시중 은행보다 수수료가 저렴하고 안전한 블록체인 기반 소액 해외송금(Remittance) 핀테크 가이드라인(금융위 규제 샌드박스 등) 적용이 필요합니다.`
    }
  },
  {
    id: 4,
    name: "IlhamCare Proxy",
    nameKr: "일함케어 프록시",
    category: "care",
    iconName: "HeartHandshake",
    demoType: "care-proxy",
    originalTitle: {
      en: "AI Hospital Guardian Delegation System",
      ko: "AI 병원 보호자 위임 시스템"
    },
    problem: {
      en: "Critical delays in guardian authorization during emergencies and surgical consent.",
      ko: "응급 현장 및 수술 동의 시 긴박한 보호자 인증 지연."
    },
    solution: {
      en: "DID-based remote guardian delegation & automated AI summaries of medical explanations.",
      ko: "DID 기반 비대면 보호자 권한 위임 및 AI 의료설명 요약 전송."
    },
    aiFeatures: {
      en: ["Automated Medical Terms Summarization", "ZKP-based Delegation Authorization", "Real-time Surgery/Insurance Consent"],
      ko: ["어려운 의료 용어 자동 요약", "ZKP 위임 권한 검증", "수술/보험 실시간 동의 확인"]
    },
    award: {
      en: "⭐️ Nominated for Medical/Healthcare Grand Prize",
      ko: "⭐️ 메디컬/헬스케어 대상 후보군 선정"
    },
    fullPlan: {
      en: `## 1. Core Mechanism and Working Principles

- **Remote DID Delegation**: If a guardian cannot be physically present, they can securely delegate surgical consent or intensive care visitation rights to the hospital via mobile DID.
- **Zero-Knowledge Proof (ZKP) Family Check**: Real-time cross-checking with resident registers verifies spousal or direct family relationships, masking unnecessary personal details.
- **AI Medical Summary & Chatbot**: AI translates complex surgery forms or physician diagnoses into clear terms, enabling immediate consent via the guardian's mobile wallet.

## 2. Key Benefits of Platform Adoption

- **Securing Golden Hours for Emergency Patients**: Speeds up procedures that would otherwise wait for the guardian's physical arrival, saving lives.
- **Preventing Dispute Risks**: Protects hospitals from unauthorized family sign-off issues by securing tamper-proof legal validity.
- **Smart Administrative Workflows**: Eliminates paper printouts and consent archives, directly updating electronic medical records (EMR).`,
      ko: `## 1. 시스템 핵심 메커니즘 및 작동 원리

- **DID 기반 비대면 권한 위임**: 보호자가 현장에 오지 못하더라도 모바일 DID를 활용해 '수술 동의 권한', '중환자실 면회 권한'을 병원 시스템에 안전하고 신속하게 암호화하여 위임할 수 있습니다.
- **영지식 증명(ZKP) 기반 가족관계 인증**: 행안부 주민등록 데이터를 실시간 대조하여 환자와 대리인의 실제 관계(가족, 법정대리인)만 확인하며, 주소 등 불필요한 개인정보는 완전히 은폐합니다.
- **AI 의료 요약 및 설명 챗봇**: 복잡한 수술 동의서나 의사의 진단 내용을 AI가 쉬운 언어로 번역/요약하여 보호자 모바일 지갑으로 전달하고 즉시 동의(서명)를 받을 수 있도록 합니다.

## 2. 플랫폼 도입의 핵심 이점

- **응급환자 골든타임 확보**: 보호자가 올 때까지 수술을 미루는 지연 상황을 원격 DID 안전 서명으로 극복하여 환자의 생명을 구합니다.
- **대리인 위조 소송 예방**: 병원 입장에서 가짜 보호자에 의한 불법 동의 분쟁을 원천 차단하고 무결한 법적 효력을 확보합니다.
- **스마트 병원 행정 구현**: 종이 동의서 출력과 관리 비용이 완전히 사라지고 원스톱 전자의무기록(EMR)에 연동됩니다.`
    }
  },
  {
    id: 5,
    name: "IlhamTrade",
    nameKr: "일함트레이드",
    category: "finance",
    iconName: "ArrowLeftRight",
    demoType: "trade-poh",
    originalTitle: {
      en: "Peer-to-Peer Market Fraud Prevention System",
      ko: "중고거래 사기 방지 시스템"
    },
    problem: {
      en: "Organized second-hand trade fraud based on identity theft, burner phones, and account laundering.",
      ko: "명의 도용, 대포폰, 계정 세탁 기반 조직적 중고거래 사기."
    },
    solution: {
      en: "Real-name DID-based Sybil-proof 1-account-per-person verification layer.",
      ko: "실명 DID 기반의 Sybil-proof 1인 1계정 실제 인간 인증 레이어."
    },
    aiFeatures: {
      en: ["Real-time Fraud Pattern Detection", "Burner Account Bot Screening", "ZKP-based Fraud History Lookup"],
      ko: ["실시간 사기 패턴 탐지", "대포 계정 봇(Bot) 스크리닝", "ZKP 기반 사기 이력 조회"]
    },
    award: {
      en: "⚡&nbsp;Standard for Safe and Clean C2C Transactions",
      ko: "⚡️ 안전하고 깨끗한 C2C 중고생태계 표준"
    },
    fullPlan: {
      en: `## 1. Core Mechanism and Working Principles

- **Proof of Humanity**: Requires AI biometric face scans (Liveness check like blinking or smiling) to issue a Proof of Humanity (PoH) blockchain VC, preventing deepfakes or bots.
- **Sybil Attack Prevention (1 Account per Person)**: Prevents scammers from opening dozens of accounts via burner phones. High-precision biometrics are bound to a single DID account.
- **Trust Score Credentials**: Aggregates trading history and ratings into a secure 'Trusted Trader' DID badge, usable across multiple platforms without leaking private data.

## 2. Key Benefits of Platform Adoption

- **Eradicating Account Laundering**: Scammers cannot re-register after being banned, ending account laundering.
- **Blocking Snipping Bots**: Screens out automated sniping scripts that steal hot deals in milliseconds, keeping the market fair.
- **Secure P2P Trading**: Allows users to check if the counterparty holds a verified identity, making transactions reliable.

## 3. Technology and Market Trends

- **Hybrid Authentication Models**: Moving from simple biometrics to hybrid models combined with official national mobile IDs and banking credentials.
- **ZKP Integration**: Answers questions like "Is this seller a clean, legal adult?" without revealing names, SSNs, or addresses.`,
      ko: `## 1. 시스템 핵심 메커니즘 및 작동 원리

- **실제 인간 증명 (Proof of Humanity)**: 계정 생성 시 AI 생체 인식(Liveness Detection, 눈깜박임이나 안면 움직임 유도)을 통해 사진이나 딥페이크가 아닌 '실제 살아있는 인간'임을 검증하고, 이를 블록체인 DID 자격증명(VC)으로 발급합니다.
- **1인 1계정 제한 (Sybil Attack 방지)**: 한 사람이 대포폰 수십 대를 이용해 가상 번호로 다중 계정을 만들어 사기 행각을 벌이는 것을 막습니다. 고유 생체 데이터와 결합된 DID는 오직 하나의 계정만 생성할 수 있도록 제한합니다.
- **신뢰 점수(Trust Score)의 VC화**: 사용자의 과거 거래 이력, 매너 온도, 신고 누적 여부 등의 데이터를 개인정보 유출 없이 '우수 거래자 인증'이라는 DID 배지 형태로 자산화하여 타 중고 플랫폼에서도 교차 활용할 수 있게 합니다.

## 2. 플랫폼 도입의 핵심 이점

- **조직적 론드리(세탁) 및 대포통장 사기 근절**: 사기꾼들이 계정이 영구정지되면 다른 명의로 재가입하는 '계정 세탁'이 불가능해집니다.
- **매크로 및 전문 업자 차단**: 꿀매물(급매물)이 올라오자마자 0.1초 만에 가로채는 매크로 프로그램과 일반 유권자로 위장한 전문 되팔이 업자의 봇(Bot) 접근을 인증 레이어 단계에서 튕겨냅니다.
- **안전한 직거래 환경 조성**: 거래 상대방이 국가가 공인하거나 플랫폼 연합이 보증하는 '인증된 인간 DID'를 보유하고 있는지 확인 후 거래할 수 있어 안심하고 직거래를 진행할 수 있습니다.

## 3. 실제 구현을 위한 기술 및 시장 흐름

- **한국형 고신뢰 인간 인증 모델**: 홍채 인식을 통해 인간임을 인증하던 월드코인(Worldcoin) 방식에서 진화하여, 국내 정부 모바일 신분증(PASS, DID) 및 금융권 인증서와 결합된 하이브리드 인증 모델로 구체화되고 있습니다.
- **영지식 증명(Zero-Knowledge Proof) 활용**: "이 판매자가 사기 이력이 없는 대한민국 국적의 성인인가?"라는 질문에 판매자의 이름·주민번호를 노출하지 않고 블록체인이 오직 "YES"라는 결괏값만 거래 플랫폼에 전달하여 완벽한 개인정보 보호를 달성합니다.`
    }
  },
  {
    id: 6,
    name: "IlhamLife",
    nameKr: "일함라이프",
    category: "care",
    iconName: "Activity",
    demoType: "life-sensor",
    originalTitle: {
      en: "AI Senior Care Proof-of-Life System",
      ko: "AI 노인 돌봄 생존 인증 시스템"
    },
    problem: {
      en: "Solitary deaths of seniors living alone, welfare blind spots, and privacy violations from invasive cameras.",
      ko: "독거노인 고독사 및 복지 사각지대, 과도한 감시로 인한 프라이버시 침해."
    },
    solution: {
      en: "Non-invasive IoT monitoring + real-time AI anomaly analysis + DID-based anonymous proof of life.",
      ko: "IoT 비침습 모니터링 + 실시간 AI 행동 이상 분석 + DID 기반 익명 생존 증명."
    },
    aiFeatures: {
      en: ["Non-invasive Radar Behavior Analysis", "Home Appliance/Energy Pattern Learning", "Immediate 119 Emergency Alert"],
      ko: ["비침습 레이더 행동 분석", "생활 가전/에너지 패턴 학습", "이상 감지 즉각 119 긴급 알림"]
    },
    award: {
      en: "👴 Local Gov Confirmed Model (Proof of Life)",
      ko: "👴 지자체 실증 우수 모델 (Proof of Life)"
    },
    fullPlan: {
      en: `## 1. Core Mechanism and Working Principles

- **Non-invasive AI Monitoring**: AI monitors daily routines using radar sensors, activity trackers, companion robots, and smart meters. Cameras are not used, protecting privacy.
- **Proof-of-Life Verifiable Credential**: When AI confirms normal active status, specific biometric details are deleted, and only a 'Verified Proof of Life' VC is generated.
- **DID Anonymous Reporting**: Sends safety status to welfare offices without exposing addresses, history, or paths.

## 2. Key Benefits of Platform Adoption

- **Preventing Solitary Deaths**: Instantly alerts caretakers or 119 if anomalies (e.g. 12 hours of inactivity or zero power usage) are detected.
- **Preventing Welfare Fraud**: Ensures pension payouts aren't claimed on behalf of deceased beneficiaries via real-time proof of life.
- **Optimizing Social Welfare**: Welfare officers can focus resources on high-risk households as automated verifications handle the majority.

## 3. Technology and Policy Challenges

- **Mitigating Oracle Problems**: Multi-sensor cross-verification algorithms must be accurate to avoid false alerts caused by pets or sensor glitches.
- **Senior-friendly UI/UX**: Zero-touch ambient authentication that runs silently without requiring seniors to operate complex smartphone apps.`,
      ko: `## 1. 시스템 핵심 메커니즘 및 작동 원리

- **비침습적 AI 모니터링**: 어르신의 가정 내 레이더 센서, 활동량 측정기, AI 반려로봇, 스마트 미터기(전력·수도 사용량 분석)를 통해 일상적인 생활 패턴을 AI가 학습합니다. 카메라로 감시하지 않아 사생활을 보호합니다.
- **생존 및 안전 자격증명(VC) 발급**: AI가 "정상 활동 중" 또는 "안전함"을 판정하면, 복잡한 개인 생체/로그 데이터는 모두 폐기하고 오직 '생존 인증 완료'라는 디지털 자격증명(Verifiable Credential)만 주기적으로 발급합니다.
- **DID 기반 익명성 보장**: 지자체나 국민연금공단 등 복지 기관에 생존 여부를 증명할 때, 어르신의 주소, 질병 이력, 실시간 동선 같은 민감 정보는 가린 채 '보건복지부 표준 인증을 통과한 생존 상태임'만 안전하게 제출합니다.

## 2. 플랫폼 도입의 핵심 이점

- **독거노인 고독사 원천 예방**: AI가 평소와 다른 이상 패턴(예: 12시간 동안 움직임 없음, 전력 사용량 전무)을 감지하는 즉시 생활지원사나 119에 응급 알림을 전송하여 골든타임을 확보합니다.
- **복지급여 부정수급 방지**: 연금이나 정부 보조금 수급자의 사망 사실이 뒤늦게 확인되어 발생하는 재정 누수를 실시간 DID 생존 인증 체계를 통해 원천 차단합니다.
- **복지 행정 효율화**: 사회복지사가 일일이 전화를 돌리거나 가정을 방문하지 않아도 시스템 상에서 안전이 자동 확인되므로, 고위험군 어르신에게 행정 자원을 집중할 수 있습니다.

## 3. 실제 구현을 위한 기술적·제도적 과제

- **오라클 문제(Oracle Problem) 방지**: 센서 오작동이나 반려동물의 움직임을 노인의 활동으로 오인하는 AI 오류를 줄이기 위해 다중 센서(생활 가전 사용량 + 음성 인식 + 활동량) 데이터의 교차 검증 알고리즘이 정교해야 합니다.
- **시니어 친화적 UI/UX**: 스마트폰 조작이 서툰 고령층이 별도의 인증 앱을 켜서 조작할 필요가 없도록, 홈 IoT 인프라 및 웨어러블 기기와 연동되어 숨쉬듯 자연스럽게 구동되는 '제로 터치(Zero-Touch)' 인증 환경이 필수적입니다.`
    }
  },
  {
    id: 7,
    name: "IlhamWill",
    nameKr: "일함윌",
    category: "finance",
    iconName: "Scroll",
    demoType: "will-smartcontract",
    originalTitle: {
      en: "Digital Will DID System",
      ko: "디지털 유언 DID 시스템"
    },
    problem: {
      en: "Inability to inherit digital assets (crypto, accounts) and disputes over paper will destruction or forgery.",
      ko: "디지털 자산(코인, SNS 계정 등)의 상속 불가 및 종이 유언장 파기/조작 분쟁."
    },
    solution: {
      en: "Automated death detection API + encrypted blockchain DID will + conditional smart contract inheritance.",
      ko: "사망 사실 자동 감지 API + 블록체인 DID 유언장 암호화 + 조건부 스마트 상속 계약."
    },
    aiFeatures: {
      en: ["Will Commentary AI Chatbot", "Handwriting & Voice Biometric Analysis", "Oracle Verification of Death Records"],
      ko: ["유언 해설 AI 챗봇", "자필 필체/목소리 생체 분석", "사망 사실 정보 오라클 검증"]
    },
    award: {
      en: "⚖️ Legal-Tech Innovation Product",
      ko: "⚖️ 리걸테크(Legal-Tech) 혁신 제품"
    },
    fullPlan: {
      en: `## 1. Core Mechanism and Working Principles

- **Testator Identity & Intent Verification**: Proves identity and mental soundness of the writer at the time of drawing up the will using DID, recording it as a VC on the blockchain combined with video and biometrics.
- **Timestamping to Prevent Forgery**: Documents dates of creation and modifications on the blockchain to clearly establish chronological sequence.
- **Conditional Smart Contract Execution**: When death is recorded via official government APIs or hospital EMRs, the encrypted digital will (VC) is unsealed and assets are transferred automatically to designated heirs.

## 2. Key Benefits of the Platform

- **Inheriting Digital Assets**: Seamlessly handles crypto assets, gaming accounts, and digital copyrights without tedious probate.
- **Preventing Theft & Will Destruction**: Encrypted wills cannot be accessed, hidden, or destroyed by stakeholders prior to the owner's death.
- **Minimizing Family Feuds**: Objective tamper-proof logs clarify authenticity, saving families from expensive lawsuits.

## 3. Legal and Regulatory Challenges

- **Legal Recognition of Digital Wills**: Current civil codes require specific hand-written, sealed, or notarized formats. A regulatory sandbox approach is needed.
- **Solving Oracle Problems**: Requires robust interfaces with authorized health records or government portals to avoid faulty death triggers.`,
      ko: `## 1. 핵심 메커니즘 및 작동 원리

- **유언자 신원 및 의사 인증**: DID를 통해 유언장 작성 당시 작성자의 신원과 정신적 온전함을 인증합니다. 비디오 촬영 데이터나 생체 인식 데이터를 결합해 DID 자격증명(VC) 형태로 블록체인에 기록합니다.
- **타임스탬프 기반 위·변조 방지**: 유언장이 작성되거나 수정된 시점을 블록체인에 실시간으로 기록하여, 유언장의 선후 관계를 명확히 증명합니다.
- **조건부 실행 스마트 계약 (Smart Contract)**: 유언자가 사망하면 시스템이 자동으로 사망 사실을 감지(행정안전부 사망신고 API 또는 병원 EMR 연동)하고, 봉인되어 있던 유언장과 디지털 자산을 지정된 상속인에게 자동으로 이전합니다.

## 2. 플랫폼의 주요 특장점

- **디지털 자산 상속 해결**: 기존 법조계에서 다루기 어려웠던 가상자산(코인), 게임 계정, 디지털 저작권 등의 소유권을 유언장 검인 절차 없이 스마트 계약으로 즉시 상속인에게 넘겨줄 수 있습니다.
- **유언장 은닉 및 파기 방지**: 종이 유언장과 달리 특정 이해관계자가 유언장을 숨기거나 훼손할 수 없으며, 유언자가 지정한 시점(사후) 전까지는 누구도 내용을 열람할 수 없도록 암호화됩니다.
- **법적 분쟁 최소화**: 유언의 진위 여부, 작성 시점, 자필 여부 등에 대한 객관적 증거가 블록체인 상에 상시 존재하므로 유가족 간의 법적 소송 비용을 획기적으로 줄입니다.

## 3. 법적 과제 및 활성화 조건

- **자필증서 유언 등의 법적 효력 요건**: 현행 민법상 유언은 자필 날인, 녹음, 공정증서 등 엄격한 형식을 요구합니다. 디지털 유언이 온전히 법적 효력을 갖추기 위해서는 '전자문서법' 및 '민법'의 추가적인 규제 완화(규제 샌드박스 등)가 필요합니다.
- **오라클 문제(Oracle Problem) 해결**: 유언자의 실제 사망 여부를 데이터 형태로 블록체인 네트워크에 오류 없이 입력해 주는 신뢰할 수 있는 기관(정부, 대형 병원)과의 시스템 연동이 필수적입니다.`
    }
  },
  {
    id: 8,
    name: "IlhamRescue",
    nameKr: "일함레스큐",
    category: "care",
    iconName: "AlertTriangle",
    demoType: "rescue-scanner",
    originalTitle: {
      en: "AI Disaster Victim Identification Platform",
      ko: "AI 기반 재난 신원 확인 플랫폼"
    },
    problem: {
      en: "Communication cutoff, visually unidentifiable victims, and chaotic manual DVI workflows in disasters.",
      ko: "재난 시 통신 단절 및 육안 식별 불가, 수작업 DVI 신원 확인 혼란."
    },
    solution: {
      en: "Offline DID + AI multimodal (face, dental X-ray, DNA) matching analysis platform.",
      ko: "오프라인 DID 인증 + AI 멀티모달(얼굴/치과엑스레이/DNA) 대조 분석 플랫폼."
    },
    aiFeatures: {
      en: ["Dental/Skeletal X-ray AI Matching", "Kinship DNA Sequence Verification", "Fake Information Filtering AI Engine"],
      ko: ["치아/골격 엑스레이 AI 매칭", "친족 관계 DNA 염기서열 판정", "가짜 정보 필터링 AI 엔진"]
    },
    award: {
      en: "⚓️ Busan Maritime & Port Safety Belt Integration",
      ko: "⚓️ 부산 해양/항만 안전 벨트 연동 연계"
    },
    fullPlan: {
      en: `## 1. Core Tech and Working Principles

- **AI Multimodal Matching**: Cross-analyzes photos, items, tattoos, and scars from the scene with family-provided media using AI models.
- **Dental & Skeletal X-ray Match**: AI rapidly compares dental records (panoramic X-rays) and chest scans to identify structural matches.
- **Rapid DNA Sequencing**: Analyzes DNA records of victims and families, verifying kinship within hours.

## 2. Key Benefits of Platform Adoption

- **Drastically Reducing Time**: Cuts down identifying processes that took weeks/months to a few hours or days.
- **Identification in Harsh Environments**: Identifies victims under severe conditions where visual checks are impossible.
- **Standardized International Sync**: Automatically generates Interpol-compliant Disaster Victim Identification (DVI) reports to coordinate globally.

## 3. Privacy & Security Considerations

- **Sensitive Data Security**: Biometrics and health logs are protected using Homomorphic Encryption and DID schemas to prevent leaks.
- **Anti-deepfake Filter**: Screens out forged claims or photos to prevent malicious inputs.`,
      ko: `## 1. 핵심 기술 및 작동 원리

- **AI 멀티모달 매칭**: 사고 현장에서 수집된 안면 사진, 소지품, 문신, 흉터 이미지와 실종자 가족이 제출한 평소 사진 및 SNS 데이터를 AI가 교차 분석하여 매칭률을 계산합니다.
- **치아 및 골격 엑스레이 분석**: 법의학적 신원 확인의 핵심인 치과 기록(파노라마 방사선 사진)과 흉부 엑스레이를 AI가 초고속으로 대조하여 골격 일치 여부를 판별합니다.
- **DNA 신속 분석 연동**: 유가족과 희생자의 DNA 염기서열 데이터를 AI 알고리즘으로 분석해 친족 관계 성립 여부를 수 시간 내에 판정합니다.

## 2. 플랫폼 도입의 핵심 이점

- **신원 확인 시간 단축**: 수주에서 수개월이 걸리던 대규모 희생자 신원 확인 작업을 며칠 또는 수 시간 이내로 단축합니다.
- **가혹 환경에서의 식별**: 화재나 붕괴 등으로 신체 훼손이 심해 육안 식별이 불가능한 경우에도 미세한 바이오 특징점을 찾아내 식별 성공률을 높입니다.
- **국제 공조 및 데이터 표준화**: 인터폴(INTERPOL)의 재난희생자자격확인(DVI) 지침에 맞춘 데이터 포맷을 자동 생성하여, 해외 재난 발생 시 국가 간 신속한 데이터 교환이 가능합니다.

## 3. 주요 고려 및 극복 과제

- **개인정보 및 생체 데이터 보호**: 민감한 의료 기록과 유전자 정보가 취급되므로, 블록체인 DID 기술 및 동형암호(Homomorphic Encryption)를 적용해 데이터 유출을 원천 차단합니다.
- **가짜 데이터(Deepfake) 필터링**: 악의적으로 조작된 실종자 사진이나 허위 제보 데이터를 걸러내는 AI 필터링 엔진이 필수적입니다.`
    }
  },
  {
    id: 9,
    name: "IlhamFolio",
    nameKr: "일함폴리오",
    category: "auth",
    iconName: "GraduationCap",
    demoType: "folio-degree",
    originalTitle: {
      en: "University Graduation & Portfolio DID",
      ko: "대학 졸업·포트폴리오 DID"
    },
    problem: {
      en: "Academic credential forgery, fake achievements, and fabricated project portfolios.",
      ko: "졸업/성적 조작, 가짜 학력 및 위조 포트폴리오 기승."
    },
    solution: {
      en: "Award & project DID credentials signed by professors/institutions + ZKP academic credentials.",
      ko: "교수/기관 서명 기반 수상/프로젝트 DID 증명 + ZKP 학력 인증."
    },
    aiFeatures: {
      en: ["Skill Matching Competency Analysis", "Resume Forgery Detection & Verification", "Selective Disclosure Filtering"],
      ko: ["실력 매칭 역량 분석", "이력 위조 감지 검증", "선택적 정보 공개 필터링"]
    },
    award: {
      en: "🎓 Digital Degree Verification System at Sogang, POSTECH, etc.",
      ko: "🎓 포항공대(POSTECH)/서강대 등 디지털학위증 기반 실증 인프라"
    },
    fullPlan: {
      en: `## 1. Key Core Features

- **Verifiable Credentials (VC) for Degrees**: Graduates store academic transcripts and graduation certificates securely in their digital wallets.
- **Portfolio Authentication**: Integrates capstone design files, papers, and GitHub code with digital signatures from advisors or institutions.
- **Selective Disclosure**: Allows candidates to hide SSNs or irrelevant low grades while proving graduation and core competencies to employers.

## 2. Benefits for Graduates and Enterprises

### Graduates
- **Time & Cost Savings**: No need to pay and issue PDF transcripts repeatedly for job applications.
- **Unified Portfolio**: Manage academics, internships, and awards from a single DID wallet.

### Employers
- **Eradicating Academic Forgery**: Real-time blockchain verification ensures credentials cannot be falsified.
- **Zero-cost Verification**: Eliminates the need to call or mail universities, accelerating hiring.

## 3. Real Cases & Implementations

- **Government Initiatives**: Ministry of Interior and Safety expands mobile integration for transcripts.
- **University Adoption**: Major schools (POSTECH, Sogang, SKKU) issue digital degrees on blockchain.`,
      ko: `## 1. 주요 핵심 기능

- **원본 보장 디지털 배지 (VC)**: 대학 졸업증, 성적표, 학과 수석 등의 타이틀을 위·변조가 불가능한 '검증 가능한 자격증명(Verifiable Credential)' 형태로 발급받아 디지털 지갑에 보관합니다.
- **포트폴리오 연동 및 인증**: 캡스톤 디자인, 논문, 소스코드(GitHub), 공모전 수상 내역을 지도교수나 학과, 대회 주최측의 디지털 서명을 받아 DID 포트폴리오로 등록합니다.
- **선택적 정보 공개 (Selective Disclosure)**: 기업에 이력서를 제출할 때 주민등록번호 뒷자리나 세부 학점 등 불필요한 정보는 가리고, 졸업 여부와 필수 프로젝트 역량만 선택하여 제출할 수 있습니다.

## 2. 구직자와 기업의 이점

### 구직자 (졸업생)
- **비용 및 시간 절감**: 취업할 때마다 대학 포털에서 유료로 증명서를 발급받아 파일로 첨부하는 번거로움이 사라집니다.
- **경력 통합 관리**: 대학 시절의 학업 성과뿐만 아니라 대외 활동, 인턴십 경력까지 하나의 DID 지갑에서 원스톱으로 관리합니다.

### 기업 (채용 담당자)
- **학력 위조 원천 차단**: 블록체인 네트워크를 통해 실시간으로 자격 원본 여부가 검증되므로 브로커를 통한 학력·학점 위조가 불가능합니다.
- **검증 비용 제로**: 대학 웹사이트나 전화, 팩스를 통해 졸업생 학력 조회를 따로 요청할 필요가 없어 채용 프로세스가 획기적으로 단축됩니다.

## 3. 실제 구축 및 도입 사례

- **정부 주도 모바일 졸업증 및 자격증**: 행정안전부 및 한국고용정보원 등이 주도하여 대학 졸업증명서와 국가기술자격증을 모바일 신분증 앱 내 DID 형태로 연동하는 인프라가 확대되고 있습니다.
- **국내 대학 도입 실적**: 포항공대(POSTECH), 서강대, 성균관대 등 국내 주요 대학들이 학위수여식에서 종이 졸업장 대신 DID 기반의 '디지털 학위증(블록체인 졸업장)'을 발급하여 학생들의 디지털 지갑에 넣어주는 서비스를 시행하고 있습니다.`
    }
  },
  {
    id: 10,
    name: "IlhamVow",
    nameKr: "일함바우",
    category: "auth",
    iconName: "CheckSquare",
    demoType: "vow-checker",
    originalTitle: {
      en: "AI Political Pledge Feasibility Verification System",
      ko: "AI 정치 공약 검증 시스템"
    },
    problem: {
      en: "Unchecked populist election promises, false candidate history, and political inconsistency.",
      ko: "선거철 포퓰리즘 선심성 공약 남발 및 허위 경력/말바꾸기 횡행."
    },
    solution: {
      en: "Candidate pledge registration on DID + AI-based budget feasibility and legal conflict evaluation.",
      ko: "후보자 공약 원본 DID 등록 + AI 기반 재정/법률 실현가능성 검증."
    },
    aiFeatures: {
      en: ["LLM Budget Feasibility Analysis", "Real-time Legal Conflict Diagnosis", "Candidate 10-Year Consistency Tracking"],
      ko: ["LLM 재정 타당성 예산 분석", "기존 법령 충돌 실시간 진단", "과거 발언 일관성(Consistency) 추적"]
    },
    award: {
      en: "🗳️ Web3 Election Tech Platform for Integrity & Trust",
      ko: "🗳️ 신뢰와 정직의 Web3 선거 테크 플랫폼"
    },
    fullPlan: {
      en: `## 1. Core Mechanism and Working Principles

- **DID Verification of Feasibility Reports**: Feasibility assessments and fact-checks generated by AI models are logged on the blockchain as DID credentials, preventing deletion.
- **AI Model Credentialing**: Authenticates evaluating AI models (version, data origins, algorithms) via DID, ensuring trust.
- **Pledge Modification Tracking**: Registers original campaign pledges as DID documents, tracking and exposing post-election shifts.

## 2. Key Benefits and Expectations

- **AI Hallucination & Manipulation Safeguard**: Prevents biased evaluations from external interference.
- **Deepfake & Fake News Screening**: Authenticates official reports, filtering out fraudulent campaign materials.
- **Anonymous Participation**: Voters can evaluate promises or join polls without revealing personal IDs (ZKP).

## 3. System Architecture

1. **Pledge Registration**: Candidates log their pledges on the ledger (timestamped).
2. **AI Multilateral Audit**: Independent AI agents assess financials, statutes, and fulfillment.
3. **Consensus**: AI evaluation results are cross-checked and compiled.
4. **Voter Interaction**: Voters query verified campaign data via secure chatbots.`,
      ko: `## 1. 시스템 핵심 메커니즘 및 작동 원리

- **검증 결과의 DID 발급**: AI가 분석한 공약의 실현 가능성 보고서와 통계 팩트체크 데이터 자체를 DID(디지털 증명서) 형태로 블록체인에 기록합니다. 한 번 발행된 검증 결과는 누구도 사후에 조작하거나 삭제할 수 없습니다.
- **평가 주체(검증 AI)의 신원 인증**: 공약을 검증한 AI 모델의 버전, 학습 데이터 출처, 검증 알고리즘을 DID로 인증합니다. 유권자는 이 검증을 수행한 AI가 중립적인 기관에 의해 인증받은 모델인지 투명하게 확인할 수 있습니다.
- **후보자 공약 이력의 DID화**: 후보자가 제출한 최초 공약 원본을 DID 문서로 등록합니다. 선거 과정에서 표심을 잡기 위해 공약을 몰래 수정하거나 말을 바꾸는 행위를 실시간으로 추적·비교합니다.

## 2. 주요 장점 및 기대 효과

- **AI 할루시네이션(왜곡) 및 조작 방지**: AI가 거짓 정보를 생성하거나 특정 세력의 압박으로 검증 결과가 왜곡되는 것을 막고, 데이터의 무결성을 보장합니다.
- **딥페이크 및 가짜 뉴스 차단**: 선거철 기승을 부리는 후보자의 가짜 공약 영상이나 허위 검증 리포트 사이에서, DID 인증 마크가 붙은 공식 AI 검증 결과만 골라낼 수 있습니다.
- **익명성 기반의 투표 연계**: 유권자는 자신의 신원을 노출하지 않고(DID 익명 인증) 안전하게 공약 평가에 참여하거나 조작 없는 여론조사에 기여할 수 있습니다.

## 3. 시스템 구성 아키텍처

1. **공약 수집 및 DID 등록**: 후보자가 공약을 플랫폼에 등록 (타임스탬프 및 신원 블록체인 기록)
2. **AI 멀티 검증**: 다수의 독립된 중립 AI 모델(재정·법률·이행률 분석)이 공약 검증 수행
3. **교차 검증 및 합의**: AI들의 분석 결과가 일치하는지 블록체인 네트워크에서 합의 프로세스 진행
4. **유권자 상호작용**: 유권자가 DID 챗봇을 통해 가짜 뉴스 염려 없이 안전하게 검증 데이터 열람`
    }
  },
  {
    id: 11,
    name: "IlhamPass Site",
    nameKr: "일함패스 사이트",
    category: "auth",
    iconName: "Shield",
    demoType: "pass-site",
    originalTitle: {
      en: "AI Construction Site Access Certification",
      ko: "AI 공사 인력 출입 인증"
    },
    problem: {
      en: "Proxy entry, uncertified workers, and illegal employment at high-risk construction sites.",
      ko: "위험 건설현장의 대리 출입 및 무면허/불법 인력 불법 고용."
    },
    solution: {
      en: "Mobile DID + AI face/biometric verification + Geofencing access control.",
      ko: "모바일 DID 신분증 + AI 얼굴 매칭/생체인증 + 위치 Geofencing 출입 통제."
    },
    aiFeatures: {
      en: ["Real-time Hazardous Task Sensing AI", "Safety Gear Vision Screening", "Biometric Face Verification"],
      ko: ["실시간 위험 작업 감지 AI", "안전장구 착용 상태 비전 분석", "안면 바이오 인증"]
    },
    award: {
      en: "👷 Essential Infrastructure for Smart Construction Site Safety",
      ko: "👷 스마트 안전 건설현장 필수 인프라"
    },
    fullPlan: {
      en: `## 1. Core Mechanism and Working Principles

- **DID Mobile Labor Certificate**: Stores training credentials, heavy equipment licenses, and health status in a DID VC.
- **AI Face & Gear Check**: AI cameras match faces at gates and screen for safety helmets or vests in under 0.2 seconds.
- **Smart Geofencing**: GPS/BLE warnings alert workers and managers if they enter restricted or high-risk zones without permission.

## 2. Key Benefits of Platform Adoption

- **Preventing Industrial Liability Risks**: Blocks unauthorized or high-risk (e.g. high blood pressure) workers from entering dangerous areas, preventing accidents.
- **Automating Attendance & Payments**: Verifiable blockchain stamps record exact work hours to resolve wage disputes.`,
      ko: `## 1. 시스템 핵심 메커니즘 및 작동 원리

- **DID 모바일 노무 증명서**: 근로자의 건설 기초안전보건교육 이수증, 용접/중장비 면허, 혈압/건강 검진 데이터를 위변조 없는 DID VC로 등록하여 관리합니다.
- **AI 안면-보호구 비전 매칭**: 현장 출입구 게이트에서 AI 카메라가 0.2초 내로 안면을 대조함과 동시에, '안전모 및 반사조끼 착용 여부'를 비전 센싱으로 스크리닝하여 합격자만 게이트를 엽니다.
- **위험 지역 스마트 지오펜싱 (Geofencing)**: 현장 내 고위험 구역(크레인 하부, 굴착 구역 등)에 무단 출입할 때, 근로자 스마트폰 DID의 GPS/BLE 신호가 인식되어 AI가 경고방송을 하고 관리자에게 통보합니다.

## 2. 플랫폼 도입의 핵심 이점

- **건설사 중대재해처벌법 리스크 방지**: 자격 없는 근로자나 노령/고혈압 근로자의 고위험 직종 무단 투입을 원천 봉쇄하여 인명 사고율을 혁신적으로 줄입니다.
- **노무 계약 및 임금 정산 자동화**: 출퇴근 시간이 위변조 없이 블록체인에 기록되므로, 노무비 허위 청구 및 임금 미지급 문제를 원천적으로 해결합니다.`
    }
  },
  {
    id: 12,
    name: "IlhamPet",
    nameKr: "일함펫",
    category: "finance",
    iconName: "Heart",
    demoType: "pet-nose",
    originalTitle: {
      en: "Pet DID Insurance Platform",
      ko: "반려동물 DID 보험 플랫폼"
    },
    problem: {
      en: "Pet identification failures leading to proxy claims (insurance fraud) and rising premiums.",
      ko: "개체 식별 오류로 인한 보험 대리 청구(보험 사기) 및 손해율 악화."
    },
    solution: {
      en: "AI biometric verification of pet nose prints/faces + blockchain Pet DID.",
      ko: "반려동물 비문(코 주름)/안면 AI 생체인증 + 블록체인 펫 DID 발급."
    },
    aiFeatures: {
      en: ["AI Nose Print Ridge Matching", "Facial Outline Feature Recognition", "AI Early Disease Prediction Model"],
      ko: ["AI 비문 패턴 매칭", "안면 윤곽 특징점 인식", "AI 질병 조기 예측 알고리즘"]
    },
    award: {
      en: "🐕 RaonSecure OmniOne Digital ID Integration Partner",
      ko: "🐕 라온시큐어 옴니원 디지털 아이디 연동 파트너"
    },
    fullPlan: {
      en: `## 1. Core Implemented Technologies

- **Biometric Integration**: Binds pet nose print ridges and facial outlines with a blockchain DID.
- **Guardian Decentralized ID**: Manages pet lifecycle data with the owner's information, shareable securely with vets and insurers.

## 2. Key Benefits & Expectations

- **Eradicating Insurance Fraud**: Stops fraudulent claims where multiple pets are treated under one policy.
- **Lowering Premiums**: Stable loss ratios from transparent IDs allow insurers to lower subscription costs.
- **Instant Insurance Claims**: Integrates with vet EMR systems for direct claims processing without paperwork.
- **Partner Programs**: Connects pet registration credentials with member rewards or facility gate controls.`,
      ko: `## 1. 핵심 구현 기술

- **생체 데이터 연동**: 반려동물의 비문(코 주름), 안면 인식 패턴 등을 추출해 위·변조가 불가능한 블록체인 DID와 결합합니다.
- **보호자 중심 분산 ID**: 보호자 정보와 반려동물의 생애 주기 데이터를 통합 관리하며, 필요 시 병원이나 보험사에 안전하게 제출할 수 있습니다.

## 2. 플랫폼의 주요 장점 및 기대 효과

- **보험 사기 방지**: 한 마리의 보험증권으로 여러 마리가 번갈아 진료를 받는 부당 청구를 원천 차단합니다.
- **보험료 절감 효과**: 식별 투명성이 확보됨에 따라 손해율이 안정되어, 장기적으로 가입자의 보험료 인하를 유도합니다.
- **신속한 보험 청구**: 동물병원 EMR(전자의무기록) 시스템과 연동되어 별도의 복잡한 서류 없이 실시간으로 보험금을 청구할 수 있습니다.
- **혜택 연계 서비스**: 디지털 신분증을 활용해 지자체 반려동물 시설 출입인증, 멤버십 구독 서비스 등 다양한 온·오프라인 혜택과 연계됩니다.

## 3. 최근 시장 동향 및 주요 플랫폼 사례

- **라온시큐어**: 블록체인 기반 신원 인증 플랫폼인 '옴니원 디지털 아이디'를 통해 반려동물 디지털 신분증 및 관련 보험 연계 서비스를 확장하고 있습니다.
- **비욘디 (마중패스)**: 공유형 분산 Pet ID 구조를 통해 AI·블록체인 기반의 반려동물 데이터 관리 솔루션을 운영하며 시드 투자를 유치했습니다.
- **블록펫**: 펫신원인증기술(PIAT) 및 안면인식을 통해 개체를 식별하고 원스톱 펫보험 가입 인프라를 개척해 온 스타트업입니다.`
    }
  },
  {
    id: 13,
    name: "IlhamDrive",
    nameKr: "일함드라이브",
    category: "auth",
    iconName: "Car",
    demoType: "drive-telemetry",
    originalTitle: {
      en: "AI Rental Car Accident Responsibility Tracking",
      ko: "AI 렌터카 사고 책임 추적"
    },
    problem: {
      en: "Unauthorized proxy driving accidents and disputes over manipulated blackbox logs in rental cars.",
      ko: "렌터카 대리 운전 사고 발생 시 실제 운전자 사칭 및 블랙박스 조작 분쟁."
    },
    solution: {
      en: "Driver DID verification + encrypted OBD2 telemetry and dashcam logs on blockchain.",
      ko: "운전자 DID 인증 + OBD2 차량 센서/영상 로그 암호화 타임스탬프 기록."
    },
    aiFeatures: {
      en: ["Driving Habit Analysis (BGE)", "Accident Collision G-Force Vision Detection", "Proxy Driver Biometric Matching"],
      ko: ["운전 습관 분석(BGE)", "사고 시점 충격 비전 감지", "대리운전자 생체 매칭"]
    },
    award: {
      en: "🚗 Mobility Insurance & Car Sharing Transparency Layer",
      ko: "🚗 모빌리티 보험 & 셰어링 투명성 레이어"
    },
    fullPlan: {
      en: `## 1. Core Mechanism and Working Principles

- **Real-time Access Check**: Drivers must tag their DID and pass face scans before ignition is enabled, stopping unlisted drivers from operating the vehicle.
- **OBD2 Blockchain Mapping**: Telemetry logs (speed, brakes, location) and blackbox video hashes are stamped to the blockchain every minute.
- **AI Accident Analysis**: When collisions are sensed, AI instantly audits blackbox frames and telemetry to seal driving records for legal reference.

## 2. Key Benefits of Platform Adoption

- **Preventing Identity Laundering in Accidents**: Stops drivers from swapping identities to claim insurance after an accident.
- **Optimizing Fleet Care**: Evaluates driving profiles (FMS) to adjust insurance rates and filter out high-risk drivers.`,
      ko: `## 1. 시스템 핵심 메커니즘 및 작동 원리

- **출발 시 운전자 DID 실시간 인증**: 차량 시동을 걸기 전 모바일 DID를 태깅하고 안면 인식을 완료해야만 시동이 켜집니다. 등록된 임차인이 아닌 타인의 무단 대리 운전을 물리적으로 방지합니다.
- **차량 텔레매틱스(OBD2) DID 연동**: 차량의 속도, 브레이크 압력, 조향각, GPS 데이터와 블랙박스 녹화 해시값을 1분 주기로 블록체인에 타임스탬프와 함께 해시 기록합니다.
- **AI 사고 원인 실시간 분석**: 사고 충격 감지 시, AI가 센서 데이터와 카메라 영상을 초고속 분석하여 충돌 시점의 주행 상황, 브레이크 작동 여부, 졸음 운전 여부를 종합 판정하여 법적 원본 자료로 봉인합니다.

## 2. 플랫폼 도입의 핵심 이점

- **사칭 운전 사고 사기 방지**: 보험 적용을 받기 위해 사고 후 계약자로 운전자를 바꿔치기하는 금융 사기를 원천 방지합니다.
- **렌터카 자산 관리 효율화**: 급가속, 급감속 등의 운전 습관 점수화(FMS)를 통해 불량 임차인의 재가입을 필터링하고 보험요율을 조정합니다.`
    }
  }
];
