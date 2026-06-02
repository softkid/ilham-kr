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
  ExternalLink,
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
import { translations, logsMap, finalLogsMap } from "./translations";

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

const getBrandUrl = (productName: string) => {
  const lower = productName.toLowerCase();
  let sub = "";
  if (lower.includes("sign")) sub = "sign";
  else if (lower.includes("face")) sub = "recruit";
  else if (lower.includes("wallet") || lower.includes("bound")) sub = "wallet";
  else if (lower.includes("care")) sub = "care";
  else if (lower.includes("trade")) sub = "trade";
  else if (lower.includes("life")) sub = "lifepass";
  else if (lower.includes("will")) sub = "will";
  else if (lower.includes("rescue")) sub = "rescue";
  else if (lower.includes("folio")) sub = "folio";
  else if (lower.includes("vow")) sub = "vow";
  else if (lower.includes("pass")) sub = "pass";
  else if (lower.includes("pet")) sub = "pet";
  else if (lower.includes("drive")) sub = "drive";
  else sub = lower.replace(/\s+/g, "");

  return `https://${sub}.ilham.kr`;
};

export default function App() {
  const [lang, setLang] = useState<"en" | "ko">("en");
  const [products] = useState<Product[]>(productsData);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"all" | "finance" | "care" | "auth">("all");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  const t = (key: string): string => {
    return translations[lang][key as keyof typeof translations["en"]] || key;
  };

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
      p.originalTitle.en.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.originalTitle.ko.includes(searchQuery) ||
      p.problem.en.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.problem.ko.includes(searchQuery) ||
      p.solution.en.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.solution.ko.includes(searchQuery);
    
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
        elements.push(<h2 key={idx}>{trimmed.replace("## ", "")}</h2>);
      } else if (trimmed.startsWith("### ")) {
        elements.push(<h3 key={idx}>{trimmed.replace("### ", "")}</h3>);
      } else if (trimmed.startsWith("- **") || trimmed.startsWith("- ")) {
        const rawContent = trimmed.replace(/^- /, "");
        const formatted = rawContent
          .replace(/^\*\*(.*?)\*\*:/, "<strong>$1</strong>:")
          .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
        
        elements.push(
          <li key={idx} style={{ listStyleType: "square" }} dangerouslySetInnerHTML={{ __html: formatted }} />
        );
      } else if (trimmed.startsWith("1. **") || /^\d+\.\s/.test(trimmed)) {
        const formatted = trimmed
          .replace(/^\d+\.\s\*\*(.*?)\*\*:/, "<strong>$1</strong>:")
          .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
        elements.push(
          <li key={idx} style={{ listStyleType: "decimal" }} dangerouslySetInnerHTML={{ __html: formatted }} />
        );
      } else if (trimmed === "") {
        // Skip spacer
      } else {
        const formatted = trimmed.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
        elements.push(
          <p key={idx} dangerouslySetInnerHTML={{ __html: formatted }} />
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
    setSimOutput([
      t("sim.init.framework"),
      t("sim.init.blockchain")
    ]);
    setSimProgress(10);

    const type = selectedProduct.demoType;

    // Signature Canvas Drawing
    if (type === "sign-proxy" && canvasRef.current) {
      const ctx = canvasRef.current.getContext("2d");
      if (ctx) {
        ctx.clearRect(0,0, 300, 150);
        ctx.strokeStyle = "#3b82f6";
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
    const typeLogs = logsMap[lang][type as keyof typeof logsMap["en"]];
    const matchingLog = typeLogs ? Object.keys(typeLogs).map(Number).filter(k => k <= progress).pop() : null;
    
    if (matchingLog !== undefined && matchingLog !== null && typeLogs) {
      const newLog = (typeLogs as any)[matchingLog];
      setSimOutput(prev => {
        if (prev.includes(newLog)) return prev;
        return [...prev, newLog];
      });
    }
  };

  const triggerSimulatorFinalOutput = (type: string) => {
    let result: string[] = [];
    const rawVal = finalLogsMap[lang][type as keyof typeof finalLogsMap["en"]];

    if (Array.isArray(rawVal)) {
      result = rawVal;
    } else if (rawVal) {
      if (type === "trade-poh") {
        const branch = rawVal as any;
        result = simChecked ? branch.fraud : branch.normal;
      } else if (type === "life-sensor") {
        const branch = rawVal as any;
        result = simChecked ? branch.danger : branch.normal;
      } else if (type === "will-smartcontract") {
        const branch = rawVal as any;
        result = simChecked ? branch.death : branch.alive;
      } else if (type === "drive-telemetry") {
        const branch = rawVal as any;
        result = simChecked ? branch.crash : branch.normal;
      }
    }

    if (result && result.length > 0) {
      setSimOutput(prev => [...prev, ...result]);
    }
  };

  return (
    <div className="app-container">
      {/* Premium Header/Navbar */}
      <header className="navbar">
        <div className="logo-section">
          <div className="logo-icon">I</div>
          <div className="logo-text">
            <span className="logo-title">{t("nav.title")}</span>
            <span className="logo-sub">{t("nav.subtitle")}</span>
          </div>
        </div>
        <div className="nav-links" style={{ display: "flex", gap: "16px", alignItems: "center" }}>
          <span className="domain-badge">
            <Globe size={14} style={{ display: "inline", marginRight: "6px", verticalAlign: "middle" }} />
            {t("nav.domain")}
          </span>
          <div className="lang-switcher">
            <button 
              className={`lang-btn ${lang === "en" ? "active" : ""}`}
              onClick={() => setLang("en")}
            >
              EN
            </button>
            <span className="lang-separator">|</span>
            <button 
              className={`lang-btn ${lang === "ko" ? "active" : ""}`}
              onClick={() => setLang("ko")}
            >
              KR
            </button>
          </div>
        </div>
      </header>

      {/* Futuristic Hero Section */}
      <section className="hero">
        <div className="hero-eyebrow">
          <Sparkles size={14} />
          {t("hero.eyebrow")}
        </div>
        <h1>
          {t("hero.title")}
        </h1>
        <p className="lead">
          {t("hero.lead")}
        </p>
      </section>

      {/* Interactive Ecosystem Node Visualizer */}
      <section className="ecosystem-section">
        <h2>{t("eco.title")}</h2>
        <p>
          {t("eco.desc")}
        </p>
        <div className="ecosystem-visualizer">
          <div className="eco-center">
            <h3>{t("eco.center_title")}</h3>
            <p>{t("eco.center_desc")}</p>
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
                  <div className="eco-node-icon-box">
                    <IconComponent name={p.iconName} size={18} />
                  </div>
                  <div className="eco-node-name">
                    <a
                      href={getBrandUrl(p.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="brand-link"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {p.name}
                      <ExternalLink size={11} style={{ display: "inline-block", marginLeft: "3px", verticalAlign: "middle" }} />
                    </a>
                  </div>
                  <div className="eco-node-name-kr">{p.nameKr}</div>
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
              {t("filter.all")}
            </button>
            <button
              onClick={() => setSelectedCategory("finance")}
              className={`tab-btn ${selectedCategory === "finance" ? "active-tab" : ""}`}
            >
              {t("filter.finance")}
            </button>
            <button
              onClick={() => setSelectedCategory("care")}
              className={`tab-btn ${selectedCategory === "care" ? "active-tab" : ""}`}
            >
              {t("filter.care")}
            </button>
            <button
              onClick={() => setSelectedCategory("auth")}
              className={`tab-btn ${selectedCategory === "auth" ? "active-tab" : ""}`}
            >
              {t("filter.auth")}
            </button>
          </div>

          <div className="search-container">
            <Search className="search-icon" />
            <input
              type="text"
              placeholder={t("search.placeholder")}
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
                  {t("card.badge." + p.category)}
                </span>
              </div>

              <div className="card-title-group">
                <div className="card-name">
                  <a
                    href={getBrandUrl(p.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="brand-link"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {p.name}
                    <ExternalLink size={13} style={{ display: "inline-block", marginLeft: "4px", verticalAlign: "middle" }} />
                  </a>
                </div>
                <div className="card-name-kr">{p.nameKr}</div>
              </div>

              <div className="card-original-title">
                <Info size={12} style={{ display: "inline", marginRight: "4px", verticalAlign: "middle" }} />
                {p.originalTitle[lang]}
              </div>

              <div className="card-desc">
                <div style={{ color: "#ef4444", fontSize: "12px", fontWeight: "bold", marginBottom: "4px" }}>{t("card.problem")}</div>
                <p style={{ fontSize: "13px", color: "#d1d5db", marginBottom: "8px" }}>{p.problem[lang]}</p>
                
                <div style={{ color: "#10b981", fontSize: "12px", fontWeight: "bold", marginBottom: "4px" }}>{t("card.solution")}</div>
                <p style={{ fontSize: "13px", color: "#d1d5db" }}>{p.solution[lang]}</p>
              </div>

              <div className="card-ai-features">
                {p.aiFeatures[lang].slice(0, 3).map((f, i) => (
                  <span key={i} className="ai-chip">🤖 {f}</span>
                ))}
                {p.aiFeatures[lang].length > 3 && <span className="ai-chip">+{p.aiFeatures[lang].length - 3}</span>}
              </div>

              <div className="card-footer">
                <span className="card-award">
                  {p.award ? p.award[lang].split(" ")[0] + " " + p.award[lang].replace(/^[^\s]+\s/, "").slice(0,18) + "..." : t("card.innovative")}
                </span>
                
                <span className="card-action-link">
                  {t("card.btn")}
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
                  {t("modal.eyebrow." + selectedProduct.category)}
                </span>
                <div className="plan-title">
                  <a
                    href={getBrandUrl(selectedProduct.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="brand-link"
                  >
                    {selectedProduct.name}
                    <ExternalLink size={16} style={{ display: "inline-block", marginLeft: "6px", verticalAlign: "middle" }} />
                  </a>
                </div>
                <div className="plan-subtitle">{selectedProduct.nameKr} | {selectedProduct.originalTitle[lang]}</div>
                
                {selectedProduct.award && (
                  <div className="plan-award-badge">
                    <Award size={14} />
                    {selectedProduct.award[lang]}
                  </div>
                )}
              </div>

              <div className="quick-callouts">
                <div className="callout-box problem">
                  <h4>{t("modal.problem_title")}</h4>
                  <p>{selectedProduct.problem[lang]}</p>
                </div>
                <div className="callout-box solution">
                  <h4>{t("modal.solution_title")}</h4>
                  <p>{selectedProduct.solution[lang]}</p>
                </div>
              </div>

              <div className="markdown-body">
                {renderPlanMarkdown(selectedProduct.fullPlan[lang])}
              </div>
            </div>

            {/* Right side: Live Custom Interactive Simulator */}
            <div className="modal-right">
              <div className="simulator-header">
                <span className="sim-badge">{t("modal.sim_badge")}</span>
                <div className="simulator-title">{selectedProduct.name} Demo</div>
                <p className="simulator-desc">
                  {t("modal.sim_desc")}
                </p>
              </div>

              <div className="sim-viewport">
                {/* Specific Simulator Widget rendering based on Product's demoType */}
                
                {/* 1. IlhamSign Proxy */}
                {selectedProduct.demoType === "sign-proxy" && (
                  <div className="scanner-container">
                    <div style={{ color: "#fff", fontSize: "13px", fontWeight: "bold", textAlign: "center" }}>
                      {t("sim.sign.title")}
                    </div>
                    <div className="signature-box" style={{ background: "#020617" }}>
                      <canvas ref={canvasRef} width={300} height={150} style={{ width: "100%", height: "100%" }} />
                      {simState === "idle" && (
                        <div style={{ pointerEvents: "none", color: "var(--text-muted)", fontSize: "12px", display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
                          <FileSignature size={24} color="var(--primary)" />
                          {t("sim.sign.ready")}
                        </div>
                      )}
                    </div>
                    <div className="sim-hud">
                      <div className="hud-row">
                        <span className="hud-label">{t("sim.sign.lbl_vc")}</span>
                        <span className="hud-val success">{t("sim.sign.val_vc")}</span>
                      </div>
                      <div className="hud-row">
                        <span className="hud-label">{t("sim.sign.lbl_ai")}</span>
                        <span className="hud-val success">{t("sim.sign.val_ai")}</span>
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
                        <span className="hud-label">{t("sim.face.lbl_fake")}</span>
                        <span className={`hud-val ${simState === "success" ? "success" : "warning"}`}>
                          {simState === "success" ? t("sim.face.val_fake_ok") : t("sim.face.val_pending")}
                        </span>
                      </div>
                      <div className="hud-row">
                        <span className="hud-label">{t("sim.face.lbl_live")}</span>
                        <span className={`hud-val ${simState === "success" ? "success" : "warning"}`}>
                          {simState === "success" ? t("sim.face.val_live_ok") : t("sim.face.val_pending")}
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
                            <div style={{ fontSize: "8px", opacity: 0.8, marginTop: "4px" }}>{t("sim.wallet.status")}</div>
                          </div>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end" }}>
                            <div style={{ fontSize: "9px" }}>NAME: SAM SMITH</div>
                            <Check size={14} color="var(--primary)" />
                          </div>
                        </div>
                      ) : (
                        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "80%", color: "var(--text-muted)", gap: "10px" }}>
                          <Wallet size={36} />
                          <span style={{ fontSize: "11px" }}>{t("sim.wallet.empty")}</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* 4. IlhamCare Proxy */}
                {selectedProduct.demoType === "care-proxy" && (
                  <div className="scanner-container">
                    <div className="sim-hud" style={{ background: "rgba(16, 185, 129, 0.03)" }}>
                      <div style={{ fontSize: "12px", fontWeight: "bold", color: "#fff", marginBottom: "8px" }}>{t("sim.care.summary")}</div>
                      <p style={{ fontSize: "11px", color: "var(--text-muted)", lineHeight: "1.5" }}>
                        {t("sim.care.summary_1")}<br />
                        {t("sim.care.summary_2")}<br />
                        {t("sim.care.summary_3")}
                      </p>
                    </div>
                    
                    <div className="sim-hud" style={{ marginTop: "10px" }}>
                      <div className="hud-row">
                        <span className="hud-label">{t("sim.care.lbl_zkp")}</span>
                        <span className={`hud-val ${simState === "success" ? "success" : "warning"}`}>
                          {simState === "success" ? t("sim.care.val_zkp_ok") : t("sim.care.val_zkp_pending")}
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
                      <span>{t("sim.trade.lbl_chk")}</span>
                    </label>

                    <div className="sim-hud">
                      <div style={{ textAlign: "center", padding: "16px 0" }}>
                        <div style={{ fontSize: "12px", color: "var(--text-muted)" }}>{t("sim.trade.lbl_status")}</div>
                        <div style={{ fontSize: "28px", fontWeight: 900, color: simState === "success" ? (simChecked ? "#ef4444" : "var(--primary)") : "#fff", marginTop: "6px" }}>
                          {simState === "success" ? (simChecked ? t("sim.trade.val_blocked") : t("sim.trade.val_verified")) : t("sim.trade.val_standby")}
                        </div>
                        <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "4px" }}>
                          {simState === "success" ? (simChecked ? t("sim.trade.desc_blocked") : t("sim.trade.desc_verified")) : t("sim.trade.desc_standby")}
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
                      <span>{t("sim.life.lbl_chk")}</span>
                    </label>

                    <div className="iot-grid">
                      <div className={`iot-cell ${simState === "success" && simChecked ? "alerting" : ""}`}>
                        <Activity className="iot-icon" size={16} />
                        <div className="iot-status">{t("sim.life.radar")}</div>
                        <div style={{ fontSize: "10px", fontWeight: "bold" }}>
                          {simState === "success" ? (simChecked ? t("sim.life.radar_alert") : t("sim.life.radar_ok")) : t("sim.life.val_pending")}
                        </div>
                      </div>
                      <div className={`iot-cell ${simState === "success" && simChecked ? "alerting" : ""}`}>
                        <Tv className="iot-icon" size={16} />
                        <div className="iot-status">{t("sim.life.tv")}</div>
                        <div style={{ fontSize: "10px", fontWeight: "bold" }}>
                          {simState === "success" ? (simChecked ? t("sim.life.tv_alert") : t("sim.life.tv_ok")) : t("sim.life.val_pending")}
                        </div>
                      </div>
                      <div className={`iot-cell ${simState === "success" && simChecked ? "alerting" : ""}`}>
                        <Smartphone className="iot-icon" size={16} />
                        <div className="iot-status">{t("sim.life.robot")}</div>
                        <div style={{ fontSize: "10px", fontWeight: "bold" }}>
                          {simState === "success" ? (simChecked ? t("sim.life.robot_alert") : t("sim.life.robot_ok")) : t("sim.life.val_pending")}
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
                      <span>{t("sim.will.lbl_chk")}</span>
                    </label>

                    <div className="sim-hud" style={{ textAlign: "center" }}>
                      <Lock size={32} color={simState === "success" && simChecked ? "var(--primary)" : "var(--secondary)"} style={{ marginBottom: "8px" }} />
                      <div style={{ fontSize: "12px", color: "var(--text-muted)" }}>{t("sim.will.lbl_status")}</div>
                      <div style={{ fontSize: "16px", fontWeight: "bold", color: "#fff", marginTop: "6px" }}>
                        {simState === "success" ? (simChecked ? t("sim.will.val_unsealed") : t("sim.will.val_locked")) : t("sim.will.val_pending")}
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
                        {simState === "success" ? t("sim.rescue.status") : t("sim.rescue.pending")}
                      </span>
                    </div>
                    <div className="sim-hud">
                      <div className="hud-row">
                        <span className="hud-label">{t("sim.rescue.lbl_dvi")}</span>
                        <span className={`hud-val ${simState === "success" ? "success" : ""}`}>
                          {simState === "success" ? t("sim.rescue.val_dvi_ok") : t("sim.rescue.val_pending")}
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
                      <div style={{ fontSize: "14px", fontWeight: "bold", color: "#fff" }}>{t("sim.folio.title")}</div>
                      <div style={{ fontSize: "10px", color: "var(--text-muted)", marginTop: "4px" }}>{t("sim.folio.subtitle")}</div>
                    </div>
                    <div className="sim-hud">
                      <div className="hud-row">
                        <span className="hud-label">{t("sim.folio.lbl_grade")}</span>
                        <span className="hud-val success">{t("sim.folio.val_grade_ok")}</span>
                      </div>
                      <div className="hud-row">
                        <span className="hud-label">{t("sim.folio.lbl_hash")}</span>
                        <span className="hud-val success" style={{ fontSize: "9px", fontFamily: "monospace" }}>0x18c3...f5b8</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* 10. IlhamVow */}
                {selectedProduct.demoType === "vow-checker" && (
                  <div className="scanner-container">
                    <div style={{ fontSize: "11px", color: "var(--text-muted)", marginBottom: "6px" }}>{t("sim.vow.lbl_title")}</div>
                    <select 
                      style={{ background: "#111827", border: "1px solid var(--border-color)", padding: "10px", borderRadius: "8px", color: "#fff", fontSize: "12px", outline: "none" }}
                      value={simInput1}
                      onChange={(e) => setSimInput1(e.target.value)}
                    >
                      <option value="">{t("sim.vow.opt_placeholder")}</option>
                      <option value="p1">{t("sim.vow.opt_1")}</option>
                      <option value="p2">{t("sim.vow.opt_2")}</option>
                    </select>

                    <div className="sim-hud" style={{ marginTop: "10px" }}>
                      <div className="hud-row">
                        <span className="hud-label">{t("sim.vow.lbl_risk")}</span>
                        <span className={`hud-val ${simState === "success" ? (simInput1 === "p1" ? "error" : "success") : ""}`}>
                          {simState === "success" ? (simInput1 === "p1" ? t("sim.vow.val_risk_high") : t("sim.vow.val_risk_safe")) : t("sim.vow.val_pending")}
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
                          <span className="hud-label">{t("sim.pass.lbl_equip")}</span>
                          <span className="hud-val success">{t("sim.pass.val_equip_ok")}</span>
                        </div>
                        <div className="hud-row">
                          <span className="hud-label">{t("sim.pass.lbl_edu")}</span>
                          <span className="hud-val success">{t("sim.pass.val_edu_ok")}</span>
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
                      <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>{t("sim.pet.lbl_scan")}</span>
                    </div>
                    <div className="sim-hud">
                      <div className="hud-row">
                        <span className="hud-label">{t("sim.pet.lbl_match")}</span>
                        <span className={`hud-val ${simState === "success" ? "success" : ""}`}>
                          {simState === "success" ? t("sim.pet.val_match_ok") : t("sim.pet.val_pending")}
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
                      <span>{t("sim.drive.lbl_chk")}</span>
                    </label>

                    <div className="sim-hud">
                      <div className="hud-row">
                        <span className="hud-label">{t("sim.drive.lbl_speed")}</span>
                        <span className="hud-val">{simState === "success" && simChecked ? "0 km/h" : "75 km/h"}</span>
                      </div>
                      <div className="hud-row">
                        <span className="hud-label">{t("sim.drive.lbl_gforce")}</span>
                        <span className={`hud-val ${simState === "success" && simChecked ? "error" : "success"}`}>
                          {simState === "success" && simChecked ? t("sim.drive.val_gforce_err") : t("sim.drive.val_gforce_ok")}
                        </span>
                      </div>
                      <div className="hud-row">
                        <span className="hud-label">{t("sim.drive.lbl_seal")}</span>
                        <span className={`hud-val ${simState === "success" && simChecked ? "success" : "warning"}`}>
                          {simState === "success" && simChecked ? t("sim.drive.val_seal_ok") : t("sim.drive.val_seal_pending")}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* LOGS OUTPUT PANELS (Rendered for all products) */}
                <div style={{ width: "100%", height: "130px", background: "#010409", border: "1px solid rgba(255,255,255,0.05)", borderRadius: "10px", marginTop: "20px", padding: "10px", overflowY: "auto", fontFamily: "monospace", fontSize: "11px", display: "flex", flexDirection: "column", gap: "4px" }}>
                  {simOutput.length === 0 ? (
                    <div style={{ color: "var(--text-muted)", textAlign: "center", marginTop: "40px" }}>
                      {t("modal.sim_log_placeholder")}
                    </div>
                  ) : (
                    simOutput.map((log, idx) => {
                      const isInfo = log.includes("[INFO]");
                      const isSuccess = log.includes("🎉") || log.includes("[성공]") || log.includes("✅") || log.includes("💚") || log.includes("🔓") || log.includes("[SUCCESS]") || log.includes("[정상]") || log.includes("VERIFIED HUMAN") || log.includes("PASS");
                      const isWarning = log.includes("🚨") || log.includes("💥") || log.includes("❌") || log.includes("🚫") || log.includes("BLOCKED") || log.includes("[경고]") || log.includes("[차단]") || log.includes("[보안]") || log.includes("[비상]") || log.includes("[긴급]");
                      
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
                      {simProgress}% {t("modal.sim_progress")}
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
                  {t("modal.btn_reset")}
                </button>
                <button 
                  className="btn" 
                  disabled={simState === "running" || (selectedProduct.demoType === "vow-checker" && !simInput1)} 
                  onClick={runSimulator}
                >
                  <Play size={14} />
                  {t("modal.btn_run")}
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
          <span className="footer-logo-title">{t("nav.title")}</span>
        </div>
        <p className="footer-text">
          {t("footer.desc")}
        </p>
        <div className="footer-links">
          <a href="#" onClick={(e) => { e.preventDefault(); alert(t("footer.alert_msg")); }}>{t("footer.links.privacy")}</a>
          <a href="#" onClick={(e) => { e.preventDefault(); alert(t("footer.alert_msg")); }}>{t("footer.links.terms")}</a>
          <a href="#" onClick={(e) => { e.preventDefault(); alert(t("footer.alert_msg")); }}>{t("footer.links.support")}</a>
        </div>
      </footer>
    </div>
  );
}
