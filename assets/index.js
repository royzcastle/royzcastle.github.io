(() => {
  const TRACKS = {
    all: {
      en: {
        title: "Full-Spectrum Enterprise AI & Architecture Portfolio (16+ Years · HK)",
        desc: "Bridging board-level Digital Transformation & IT Governance with hands-on Agentic AI, Cloud Data, SAP/ERP, ISO 20022 Banking Integration, and HKMA-aligned IAM/IGA/PAM Security.",
        tags: ["Google Cloud PMLE", "HKU M.Sc. CS", "PMP & PSM II", "SAP FI/SD/ABAP", "1,500+ Cloud Envs", "Trilingual 粵/普/EN"],
        repo: "https://github.com/royzcastle",
        repoLabel: "Browse All Open-Source Reference SDKs ↗"
      },
      zh: {
        title: "全方位企業級 AI 與架構轉型作品集（16+ 年香港及亞太實戰）",
        desc: "打通董事會層級數碼轉型治理與一線 Agentic AI、雲數據湖、SAP/ERP、ISO 20022 銀企直連及 HKMA 合規 IAM/IGA/PAM 安全架構落地。",
        tags: ["Google Cloud PMLE", "港大計算機碩士", "PMP · PSM II", "SAP 三證", "1,500+ 雲端環境", "粵 / 普 / 英三語"],
        repo: "https://github.com/royzcastle",
        repoLabel: "檢視全部開源參考架構 SDK ↗"
      }
    },
    "agentic-ai": {
      en: {
        title: "Track 1 · Enterprise & Agentic AI / GenAI Solution Architect",
        desc: "De-risks production LLM/RAG & Multi-Agent rollouts via RBAC retrieval, MCP/tool guardrails, FinOps circuit breakers, and deterministic CI eval gates — backed by Google Cloud PMLE, Deep Learning OCR/IDP, ML forecasting, and AI-assisted testing.",
        tags: ["Google Cloud PMLE", "Governed RAG & MCP", "Multi-Agent FinOps", "ML Forecasting & IDP", "AI Eval Harness"],
        repo: "https://github.com/royzcastle/governed-agentic-ai-gateway",
        repoLabel: "Inspect governed-agentic-ai-gateway SDK ↗"
      },
      zh: {
        title: "賽道一 · 企業級 Agentic AI / GenAI 解決方案架構師與 AI 負責人",
        desc: "以權限感知 RAG、MCP/工具護欄、FinOps 成本熔斷器及確定性 CI 評測門禁確保多智能體安心上線；結合 Google PMLE、深度學習 OCR/IDP、ML 預測與 AI 測試自動化實戰。",
        tags: ["Google Cloud PMLE", "權限感知 RAG", "Multi-Agent FinOps", "ML 預測 & OCR/IDP", "CI 評測門禁"],
        repo: "https://github.com/royzcastle/governed-agentic-ai-gateway",
        repoLabel: "檢視 governed-agentic-ai-gateway 開源碼 ↗"
      }
    },
    "it-leadership": {
      en: {
        title: "Track 2 · Head of IT / Director of Digital Transformation / Deputy CTO",
        desc: "Proven executive delivery leading end-to-end frontline-to-CEO-Office SOP digitization, ERP & HR Tech modernization, Cloud AI CRM adoption, vendor/budget governance, and 20+ cross-border HK/GBA teams.",
        tags: ["End-to-End SOP Digitization", "ERP + HR Tech + AI CRM", "20+ HK/GBA Team Lead", "Board ROI & FinOps", "PMP & PSM II"],
        repo: "https://github.com/royzcastle/enterprise-erp-iso20022-ai-bridge",
        repoLabel: "Inspect Enterprise AI & ERP Reference Repo ↗"
      },
      zh: {
        title: "賽道二 · IT 負責人 / 數碼轉型總監 / 副首席技術官 (Deputy CTO)",
        desc: "主導前線資產流轉至 CEO 辦公室審批全鏈路 SOP 數碼化、ERP/HR Tech/雲端 AI CRM 生態統籌、供應商與預算治理及 20+ 人港粵研發團隊管理。",
        tags: ["端到端 SOP 數碼化", "ERP + HR Tech + AI CRM", "20+ 港粵團隊管理", "董事會 ROI 治理", "PMP · PSM II"],
        repo: "https://github.com/royzcastle/enterprise-erp-iso20022-ai-bridge",
        repoLabel: "檢視企業 ERP 與自動化參考倉 ↗"
      }
    },
    "enterprise-sap": {
      en: {
        title: "Track 3 · Principal Enterprise, SAP & Banking Integration Architect",
        desc: "16+ years integrating mission-critical cores: 10+ Tier-1 SAP programs (FI/SD/MM/ABAP + SuccessFactors), 200+ enterprise APIs, Southeast Asian bank ISO 20022 Host-to-Host payment rails, and 1,500+ cloud EIM data lakes.",
        tags: ["SAP FI/SD/ABAP Certified", "200+ Enterprise APIs", "ISO 20022 H2H Banking", "1,500+ EIM Data Lakes", "IBM Certified DBA"],
        repo: "https://github.com/royzcastle/enterprise-erp-iso20022-ai-bridge",
        repoLabel: "Inspect enterprise-erp-iso20022-ai-bridge SDK ↗"
      },
      zh: {
        title: "賽道三 · 首席企業架構師 / SAP 與銀行核心集成架構負責人",
        desc: "16+ 年大型核心系統集成：10+ 複雜 SAP 項目（FI/SD/MM/ABAP + SuccessFactors）、200+ 企業級 API、東南亞大行 ISO 20022 銀企直連及 1,500+ 雲端數據湖環境。",
        tags: ["SAP FI/SD/ABAP 三證", "200+ 企業 API", "ISO 20022 銀企直連", "1,500+ 數據湖環境", "IBM 認證 DBA"],
        repo: "https://github.com/royzcastle/enterprise-erp-iso20022-ai-bridge",
        repoLabel: "檢視 enterprise-erp-iso20022-ai-bridge ↗"
      }
    },
    "cyber-iam": {
      en: {
        title: "Track 4 · Cybersecurity Architect / IAM·IGA·PAM & AI Identity Lead",
        desc: "Architected financial-grade IAM, IGA, and PAM solutions for HKMA-regulated banks and government entities; led ML anomaly detection & entitlement risk scoring, now extended to Non-Human Identities (NHI) and AI Agent delegation governance.",
        tags: ["HKMA / Banking Compliance", "IAM · IGA · PAM", "AI Agent Delegation & NHI", "Composite Human+Agent SoD", "Pre-Sales RFP to Delivery"],
        repo: "https://github.com/royzcastle/nhi-agent-identity-governance",
        repoLabel: "Inspect nhi-agent-identity-governance SDK ↗"
      },
      zh: {
        title: "賽道四 · 網絡安全架構師 / IAM·IGA·PAM 與 AI 身份治理負責人",
        desc: "深耕服務金管局 (HKMA) 持牌銀行及政府機構的 IAM/IGA/PAM 架構諮詢與交付；主導 IGA ML 異常檢測與權限風險評分，並延伸至非人類身份 (NHI) 及 AI Agent 委託授權治理。",
        tags: ["HKMA / 金融合規", "IAM · IGA · PAM", "AI Agent 委託與 NHI", "人機複合 SoD 檢查", "售前 RFP 至交付"],
        repo: "https://github.com/royzcastle/nhi-agent-identity-governance",
        repoLabel: "檢視 nhi-agent-identity-governance 開源碼 ↗"
      }
    },
    "pmo-delivery": {
      en: {
        title: "Track 5 · IT PMO Director / VP–SVP Program & Agile Delivery Lead",
        desc: "PMP + PSM II certified program leader governing concurrent enterprise cloud, financial, and ERP transformations across Hong Kong, GBA, and APAC — combining RAID/budget discipline with AI-accelerated engineering delivery.",
        tags: ["PMP + PSM II", "Multi-Vendor Governance", "RAID & Budget Control", "Agile Scrum Scale", "Cross-Border Delivery"],
        repo: "https://github.com/royzcastle/governed-agentic-ai-gateway",
        repoLabel: "Inspect Deterministic Delivery & Eval Harness ↗"
      },
      zh: {
        title: "賽道五 · IT PMO 總監 / 大型數碼與 AI 項目群交付負責人",
        desc: "持有 PMP 與 PSM II 雙認證，統籌跨香港、大灣區及亞太區大型金融、保險與企業雲數轉型項目群，結合嚴謹 RAID/預算管控與 AI 賦能敏捷工程交付。",
        tags: ["PMP + PSM II 雙證", "多供應商治理", "RAID 與預算管控", "規模化敏捷轉型", "港粵跨區交付"],
        repo: "https://github.com/royzcastle/governed-agentic-ai-gateway",
        repoLabel: "檢視確定性交付與評測框架 ↗"
      }
    }
  };

  const I18N = {
    en: {
      kicker: "HONG KONG · EXECUTIVE ARCHITECTURE & AI PORTFOLIO",
      title: "Enterprise AI, Architecture & Transformation",
      subtitle: "16+ Years Delivering Regulated AI, Cloud Data, SAP/ERP & Financial-Grade IAM/IGA/PAM Across HK & APAC",
      printBtn: "Print Brief",
      ghBtn: "GitHub SDKs ↗",
      lensKicker: "LOW-FRICTION EXECUTIVE ROLE ALIGNMENT",
      lensTitle: "Filter by Target Mandate — or Paste a Job Description",
      jdOpenBtn: "Instant JD Fit Analyzer ↓",
      tAll: "All Showcases (6)",
      tAi: "Agentic AI & GenAI Architect",
      tIt: "Head of IT & Digital Transformation",
      tEa: "Principal EA, SAP & Integration",
      tSec: "Cybersecurity, IAM/IGA & AI Identity",
      tPmo: "Executive PMO & AI Delivery",
      sampleLabel: "Try a typical HK 80k–250k/m mandate:",
      analyzeBtn: "Run Instant Alignment Check",
      clearBtn: "Reset",
      privacyNote: "100% client-side in your browser — zero data leaves your device.",
      showKicker: "INTERACTIVE REFERENCE SANDBOXES (ZERO DEPENDENCIES)",
      showTitle: "Six Hands-On Executive Showcases",
      showMeta: "Click any card to inspect live architecture & interactive controls",
      ossKicker: "RUNNABLE PROOF OF WORK · CI-VERIFIED PYTHON",
      ossTitle: "Open-Source Reference Architectures on GitHub",
      scopeSummary: "Confidentiality & Scope Notice",
      langBtn: "繁體中文"
    },
    zh: {
      kicker: "香港 · 企業級 AI 與架構轉型高管作品集",
      title: "企業級 AI、解決方案架構與數碼轉型",
      subtitle: "16+ 年香港及亞太大型企業 AI 落地、雲數據平台、SAP/ERP 現代化與金融合規 IAM/IGA/PAM 安全實戰",
      printBtn: "列印一頁簡報",
      ghBtn: "GitHub 開源倉 ↗",
      lensKicker: "低摩擦高管崗位即時對齊器",
      lensTitle: "按目標職位賽道篩選 — 或直接貼上職位描述 (JD)",
      jdOpenBtn: "即時 JD 匹配分析器 ↓",
      tAll: "全部互動沙盒 (6)",
      tAi: "Agentic AI / GenAI 架構師",
      tIt: "IT 負責人 / 數碼轉型總監",
      tEa: "首席企業架構 / SAP 與集成",
      tSec: "網絡安全 / IAM·IGA 與 AI 身份",
      tPmo: "IT PMO 總監 / AI 交付負責人",
      sampleLabel: "試用典型香港 80k–250k/月 職位範例：",
      analyzeBtn: "立即運行匹配分析",
      clearBtn: "重置",
      privacyNote: "100% 瀏覽器本地即時運算 — 絕不上傳任何 JD 資料。",
      showKicker: "零依賴互動式架構沙盒",
      showTitle: "六大可互動企業級架構展示",
      showMeta: "點擊任意卡片進入互動控制面與場景模擬",
      ossKicker: "可運行工程佐證 · GITHUB CI 綠標驗證",
      ossTitle: "GitHub 旗艦開源參考架構 SDK",
      scopeSummary: "保密與展示範圍聲明 (Scope Notice)",
      langBtn: "English"
    }
  };

  const SAMPLES = {
    wealthtech: "Deputy CTO / Assistant Director Enterprise AI Architecture (HKD 1.8M-3M): Define enterprise AI and digital transformation roadmap, architect production LLM, RAG, and Agentic AI platforms with FinOps governance, cloud data lakes, and executive stakeholder alignment across Hong Kong & APAC.",
    hsbc: "Senior Applied AI / Agentic AI Lead (Banking, Central HK): Build multi-agent tool orchestration and stateful workflows with identity delegation records, permission verification, Segregation of Duties, budget guardrails, and HKMA compliance auditability.",
    bankdt: "Director, Head of Digital Transformation & PMO Governance (Banking / Insurance HK): Lead end-to-end SOP digitization, core platform modernization, vendor & budget RAID governance with PMP/Agile Scrum leadership and trilingual executive communication.",
    saphead: "Head of IT / Principal Solution Architect (Conglomerate / Banking): Lead SAP ERP (FI/SD/MM/SuccessFactors) modernization, 200+ enterprise API integrations, ISO 20022 Host-to-Host banking payment automation, OCR/IDP document pipelines, and cross-border HK/GBA engineering teams."
  };

  const PILLARS = [
    { id: "agentic-ai", name: "Agentic AI / LLM / RAG / ML", kws: ["ai", "agent", "agentic", "llm", "genai", "rag", "ml", "machine learning", "vertex", "openai", "azure ai", "databricks", "mlops", "ocr", "idp", "copilot", "finops", "eval", "python"] },
    { id: "it-leadership", name: "IT Leadership & Digital Transformation", kws: ["head of it", "director", "cto", "cio", "vp", "svp", "avp", "digital transformation", "roadmap", "strategy", "stakeholder", "ceo", "board", "sop", "crm", "change management", "budget", "vendor"] },
    { id: "enterprise-sap", name: "Enterprise Architecture, SAP & Integration", kws: ["architect", "enterprise architecture", "solution architect", "sap", "erp", "successfactors", "api", "integration", "iso 20022", "payment", "banking", "cloud", "data lake", "etl", "dba", "azure", "aws", "gcp", "microservices"] },
    { id: "cyber-iam", name: "Cybersecurity, IAM/IGA/PAM & AI Identity", kws: ["security", "cyber", "infosec", "iam", "iga", "pam", "identity", "delegation", "zero trust", "hkma", "compliance", "governance", "risk", "sod", "privilege", "audit", "sailpoint", "nhi"] },
    { id: "pmo-delivery", name: "PMO, Program & Agile Delivery", kws: ["pmo", "program", "programme", "project manager", "delivery", "pmp", "scrum", "agile", "raid", "cross-border", "team", "hong kong", "apac", "cantonese", "mandarin", "trilingual", "insurance", "wealth"] }
  ];

  let lang = "en";
  let activeTrack = "all";
  let isComposing = false;

  const briefEl = document.getElementById("trackBrief");
  const cards = Array.from(document.querySelectorAll(".project-card"));
  const pills = Array.from(document.querySelectorAll(".track-pill"));

  function renderTrack(trackKey) {
    activeTrack = TRACKS[trackKey] ? trackKey : "all";
    pills.forEach(p => p.setAttribute("aria-selected", p.dataset.track === activeTrack ? "true" : "false"));
    const info = TRACKS[activeTrack][lang];
    briefEl.innerHTML = `
      <div>
        <h3>${info.title}</h3>
        <p>${info.desc}</p>
        <div class="track-links">
          <a href="${info.repo}" target="_blank" rel="noopener noreferrer">${info.repoLabel}</a>
        </div>
      </div>
      <div class="track-highlights">${info.tags.map(t => `<span>${t}</span>`).join("")}</div>
    `;
    cards.forEach(card => {
      const tracks = (card.dataset.tracks || "").split(",");
      if (activeTrack === "all") {
        card.classList.remove("dimmed", "matched");
      } else if (tracks.includes(activeTrack)) {
        card.classList.remove("dimmed");
        card.classList.add("matched");
      } else {
        card.classList.add("dimmed");
        card.classList.remove("matched");
      }
    });
    if (activeTrack !== "all") {
      history.replaceState(null, "", "#track=" + activeTrack);
    } else if (location.hash.startsWith("#track=")) {
      history.replaceState(null, "", location.pathname);
    }
  }

  function applyLang() {
    const dict = I18N[lang];
    document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.textContent = dict[k];
    });
    document.getElementById("langToggle").textContent = dict.langBtn;
    renderTrack(activeTrack);
  }

  pills.forEach(p => p.addEventListener("click", () => renderTrack(p.dataset.track)));
  document.getElementById("langToggle").addEventListener("click", () => {
    lang = lang === "en" ? "zh" : "en";
    applyLang();
  });
  document.getElementById("printBriefBtn").addEventListener("click", () => window.print());

  const jdDrawer = document.getElementById("jdDrawer");
  const toggleJdBtn = document.getElementById("toggleJdBtn");
  toggleJdBtn.addEventListener("click", () => {
    const open = jdDrawer.hasAttribute("hidden");
    if (open) {
      jdDrawer.removeAttribute("hidden");
      toggleJdBtn.setAttribute("aria-expanded", "true");
    } else {
      jdDrawer.setAttribute("hidden", "");
      toggleJdBtn.setAttribute("aria-expanded", "false");
    }
  });

  const jdInput = document.getElementById("jdInput");
  const jdResult = document.getElementById("jdResult");

  jdInput.addEventListener("compositionstart", () => { isComposing = true; });
  jdInput.addEventListener("compositionend", () => { isComposing = false; });

  function analyzeJD() {
    if (isComposing) return;
    const raw = (jdInput.value || "").trim().toLowerCase();
    if (!raw) {
      jdResult.setAttribute("hidden", "");
      return;
    }
    const scores = PILLARS.map(p => {
      const hits = p.kws.filter(kw => raw.includes(kw));
      const pct = Math.min(98, Math.round(32 + hits.length * 14));
      return { ...p, hits, pct: hits.length ? pct : 22 };
    }).sort((a, b) => b.pct - a.pct);

    const top = scores[0];
    const second = scores[1];
    const overall = Math.min(97, Math.round(top.pct * 0.62 + second.pct * 0.38));
    renderTrack(top.id);

    const trackMeta = TRACKS[top.id][lang];
    jdResult.removeAttribute("hidden");
    jdResult.innerHTML = `
      <div class="jd-res-grid">
        <div class="jd-score-box">
          <strong>${overall}%</strong>
          <span>${overall >= 85 ? "S-FIT ALIGNMENT" : "STRONG ALIGNMENT"}</span>
        </div>
        <div>
          <strong style="font-size:15px;color:#0b1f3a;">Primary Match: ${trackMeta.title}</strong>
          <p style="margin:4px 0 8px;font-size:12.5px;color:#334155;">Matched signals: ${[...new Set(scores.flatMap(s => s.hits))].slice(0, 12).map(x => `<code>${x}</code>`).join(", ") || "Executive architecture & transformation baseline"}</p>
          <div class="jd-bars">
            ${scores.map(s => `
              <div class="jd-bar-row">
                <span>${s.name}</span>
                <div class="jd-bar-track"><div class="jd-bar-fill" style="width:${s.pct}%"></div></div>
                <strong>${s.pct}%</strong>
              </div>
            `).join("")}
          </div>
          <div class="track-links">
            <a href="${trackMeta.repo}" target="_blank" rel="noopener noreferrer">${trackMeta.repoLabel}</a>
            <a href="#projectGrid">Highlighted Live Sandboxes Below ↓</a>
          </div>
        </div>
      </div>
    `;
  }

  document.getElementById("analyzeJdBtn").addEventListener("click", analyzeJD);
  document.getElementById("clearJdBtn").addEventListener("click", () => {
    jdInput.value = "";
    jdResult.setAttribute("hidden", "");
    renderTrack("all");
  });
  document.querySelectorAll(".sample-chip").forEach(btn => {
    btn.addEventListener("click", () => {
      jdInput.value = SAMPLES[btn.dataset.sample] || "";
      analyzeJD();
    });
  });

  // Support deep links like https://royzcastle.github.io/#track=agentic-ai
  const hashMatch = location.hash.match(/track=([a-z-]+)/);
  renderTrack(hashMatch ? hashMatch[1] : "all");
})();
