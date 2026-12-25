(() => {
  const TRACKS = {
    all: {
      en: {
        title: "Full-Spectrum Enterprise AI & Architecture Portfolio (16+ Years · HK)",
        desc: "Bridging board-level Digital Transformation & IT Governance with hands-on Agentic AI, Cloud Data, SAP/ERP, ISO 20022 Banking Integration, and HKMA-aligned IAM/IGA/PAM Security.",
        tags: ["Google Cloud PMLE", "HKU M.Sc. CS", "PMP & PSM II", "3x SAP Certified", "1,500+ Cloud Envs", "Trilingual 粵/普/EN"],
        repo: "https://github.com/royzcastle",
        repoLabel: "Browse All Open-Source Reference SDKs ↗"
      },
      zh: {
        title: "全方位企業級 AI 與架構轉型作品集（16+ 年香港及亞太實戰）",
        desc: "打通董事會層級數碼轉型治理與一線 Agentic AI、雲端數據湖、SAP/ERP、ISO 20022 銀企直連及 HKMA 合規 IAM/IGA/PAM 安全架構落地。",
        tags: ["Google Cloud PMLE", "香港大學計算機科學碩士", "PMP 及 PSM II 國際認證", "SAP 認證顧問 (FI/SD/ABAP)", "1,500+ 雲端環境", "粵 / 普 / 英三語"],
        repo: "https://github.com/royzcastle",
        repoLabel: "檢視全部參考實作 SDK ↗"
      }
    },
    "agentic-ai": {
      en: {
        title: "Track 1 · Enterprise & Agentic AI / GenAI Solution Architect",
        desc: "De-risks production LLM/RAG & Multi-Agent rollouts via RBAC retrieval, parameter-bound HITL guardrails, FinOps circuit breakers, and deterministic CI eval gates — backed by Google Cloud PMLE, Deep Learning OCR/IDP, ML forecasting, and AI-assisted testing.",
        tags: ["Google Cloud PMLE", "Governed RAG & MCP", "Multi-Agent FinOps", "ML Forecasting & IDP", "AI Eval Harness"],
        repo: "https://github.com/royzcastle/governed-agentic-ai-gateway",
        repoLabel: "Inspect governed-agentic-ai-gateway SDK ↗"
      },
      zh: {
        title: "賽道一 · 企業級 Agentic AI / GenAI 解決方案架構師與 AI 負責人",
        desc: "以權限感知 RAG、參數綁定審批護欄、FinOps 成本熔斷器及確定性 CI 評測門禁確保多智能體安心上線；結合 Google PMLE、深度學習 OCR/IDP、ML 預測與 AI 測試自動化實戰。",
        tags: ["Google Cloud PMLE", "權限感知 RAG", "Multi-Agent FinOps", "ML 預測 & OCR/IDP", "CI 評測門禁"],
        repo: "https://github.com/royzcastle/governed-agentic-ai-gateway",
        repoLabel: "檢視 governed-agentic-ai-gateway 參考實作 SDK ↗"
      }
    },
    "it-leadership": {
      en: {
        title: "Track 2 · Head of IT / Director of Digital Transformation / Deputy CTO",
        desc: "Proven executive delivery leading end-to-end frontline-to-CEO-Office SOP digitization, ERP & HR Tech modernization, Cloud AI CRM adoption, vendor/budget governance, and a 20+ engineer cross-border HK/GBA delivery team.",
        tags: ["End-to-End SOP Digitization", "ERP + HR Tech + AI CRM", "20+ HK/GBA Eng Team Lead", "Board ROI & FinOps", "PMP & PSM II"],
        repo: "https://github.com/royzcastle/enterprise-erp-iso20022-ai-bridge",
        repoLabel: "Inspect Enterprise AI & ERP Reference Repo ↗"
      },
      zh: {
        title: "賽道二 · 資訊科技主管 / 數碼轉型總監 / 副首席技術官 (Deputy CTO)",
        desc: "主導前線資產流轉至 CEO 辦公室審批全鏈路 SOP 數碼化、ERP/HR Tech/雲端 AI CRM 生態統籌、供應商與預算治理及 20+ 人港粵研發團隊管理。",
        tags: ["端到端 SOP 數碼化", "ERP + HR Tech + AI CRM", "20+ 人港粵研發團隊", "董事會 ROI 治理", "PMP 及 PSM II 國際認證"],
        repo: "https://github.com/royzcastle/enterprise-erp-iso20022-ai-bridge",
        repoLabel: "檢視企業 ERP 與自動化參考架構庫 ↗"
      }
    },
    "enterprise-sap": {
      en: {
        title: "Track 3 · Principal Enterprise, SAP & Banking Integration Architect",
        desc: "16+ years integrating mission-critical cores: 10+ Tier-1 SAP programs (FI/SD/MM/Retail/ABAP + SuccessFactors), 200+ enterprise API integrations, Southeast Asian Tier-1 bank ISO 20022 Host-to-Host payment rails, and 1,500+ cloud EIM data lakes.",
        tags: ["3x SAP Certified (FI/SD/ABAP)", "200+ Enterprise APIs", "ISO 20022 H2H Banking", "1,500+ EIM Data Lakes", "IBM Certified DBA"],
        repo: "https://github.com/royzcastle/enterprise-erp-iso20022-ai-bridge",
        repoLabel: "Inspect enterprise-erp-iso20022-ai-bridge SDK ↗"
      },
      zh: {
        title: "賽道三 · 首席企業架構師 / SAP 與銀行核心系統整合架構負責人",
        desc: "16+ 年大型核心系統整合：10+ 複雜 SAP 項目（FI/SD/MM/Retail/ABAP 及 SuccessFactors）、200+ 企業級 API 整合、東南亞大行 ISO 20022 銀企直連及 1,500+ 雲端數據湖環境。",
        tags: ["SAP 認證顧問 (FI/SD/ABAP)", "200+ 企業級 API 整合", "ISO 20022 銀企直連", "1,500+ 數據湖環境", "IBM 認證數據庫管理員"],
        repo: "https://github.com/royzcastle/enterprise-erp-iso20022-ai-bridge",
        repoLabel: "檢視 enterprise-erp-iso20022-ai-bridge ↗"
      }
    },
    "cyber-iam": {
      en: {
        title: "Track 4 · Cybersecurity Architect / IAM·IGA·PAM & AI Identity Lead",
        desc: "Architected financial-grade IAM, IGA, and PAM solutions for HKMA-regulated banks and government entities; led ML anomaly detection & entitlement risk scoring, now extended to Non-Human Identities (NHI) and fleet-wide AI Agent delegation governance.",
        tags: ["HKMA / Banking Compliance", "IAM · IGA · PAM", "AI Agent Delegation & NHI", "Fleet-Wide Human+NHI SoD", "Pre-Sales RFP to Delivery"],
        repo: "https://github.com/royzcastle/nhi-agent-identity-governance",
        repoLabel: "Inspect nhi-agent-identity-governance SDK ↗"
      },
      zh: {
        title: "賽道四 · 網絡安全架構師 / IAM·IGA·PAM 與 AI 身份治理負責人",
        desc: "深耕服務香港金管局 (HKMA) 持牌銀行及政府機構的 IAM/IGA/PAM 架構諮詢與交付；主導 IGA 機器學習異常檢測與權限風險評分，並延伸至非人類身份 (NHI) 及 AI Agent 委託授權治理。",
        tags: ["HKMA / 金融合規", "IAM · IGA · PAM", "AI Agent 委託與 NHI", "全域人機 SoD 衝突檢測", "售前 RFP 至交付"],
        repo: "https://github.com/royzcastle/nhi-agent-identity-governance",
        repoLabel: "檢視 nhi-agent-identity-governance 參考實作 SDK ↗"
      }
    },
    "pmo-delivery": {
      en: {
        title: "Track 5 · IT PMO Director / VP–SVP Program & Agile Delivery Lead",
        desc: "PMP + PSM II certified program leader governing concurrent enterprise cloud, financial, and ERP transformations across Hong Kong, GBA, and APAC — combining RAID/budget discipline with AI-accelerated engineering delivery.",
        tags: ["PMP + PSM II", "Multi-Vendor Governance", "RAID & Budget Control", "Agile Scrum Scale", "20+ HK/GBA Delivery"],
        repo: "https://github.com/royzcastle/governed-agentic-ai-gateway",
        repoLabel: "Inspect Deterministic Delivery & Eval Harness ↗"
      },
      zh: {
        title: "賽道五 · IT PMO 總監 / 大型數碼與 AI 項目群交付負責人",
        desc: "持有 PMP 及 PSM II 國際認證，統籌跨香港、大灣區及亞太區大型金融、保險與企業雲端及數據轉型項目群，結合嚴謹 RAID/預算管控與 AI 賦能敏捷工程交付。",
        tags: ["PMP 及 PSM II 國際認證", "多供應商治理", "RAID 與預算管控", "規模化敏捷轉型", "20+ 人港粵跨區交付"],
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
      cred1: "HKU M.Sc. Computer Science",
      cred2: "Google Cloud Professional ML Engineer",
      cred3: "PMP & PSM II",
      cred4: "3x SAP Certified (FI/SD/ABAP) · IBM DBA",
      cred5: "1,500+ Cloud & EIM Envs",
      cred6: "200+ APIs · ISO 20022 H2H",
      cred7: "Trilingual HK Local (粵 / 普 / EN)",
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
      smp1: "Deputy CTO / Enterprise AI Architect",
      smp2: "Agentic AI & Identity Delegation",
      smp3: "Bank / Insurer Digital Transformation",
      smp4: "Head of IT / SAP & ISO 20022",
      jdPlaceholder: "Paste any Hong Kong AI / Architecture / IT Leadership JD (English or 中文) here to inspect domain alignment, matched credentials, and live sandboxes...",
      analyzeBtn: "Run Instant Alignment Check",
      clearBtn: "Reset",
      privacyNote: "100% client-side in your browser — zero data leaves your device.",
      showKicker: "INTERACTIVE REFERENCE SANDBOXES (ZERO DEPENDENCIES)",
      showTitle: "Six Hands-On Executive Showcases",
      showMeta: "Click any card to inspect live architecture & interactive controls",
      c1Meta: "EXECUTIVE REPORTING · MICROSOFT TEAMS",
      c1Title: "AI Executive Brief",
      c1Desc: "CEO-Office flash-report intelligence dashboard with sideload-ready Microsoft Teams Adaptive Cards and KPI anomaly synthesis.",
      c1s1: "CEO Office SOP", c1s2: "Teams Adaptive Card", c1s3: "KPI Narrative",
      c2Meta: "AGENTIC GOVERNANCE · GUARDRAIL POC",
      c2Title: "Governed Agentic Stack",
      c2Desc: "Five-layer control-bounded RAG & tool execution stack: permission-aware retrieval, scoped actions, human approval gates, and audit lineage.",
      c2s1: "5 control layers", c2s2: "Permission-aware RAG", c2s3: "Audit lineage",
      c3Meta: "IDENTITY · HKMA COMPLIANCE · NHI",
      c3Title: "IGA, PAM & AI Agent Identity",
      c3Desc: "Interactive financial-grade identity sandbox covering JML lifecycle, fleet Segregation of Duties, Zero Standing Privilege, and AI agent delegation.",
      c3s1: "JML & Fleet SoD", c3s2: "Zero standing privilege", c3s3: "AI agents & NHI",
      c4Meta: "HYPERAUTOMATION · SAP · ISO 20022",
      c4Title: "Hyperautomation & ISO 20022 Control",
      c4Desc: "Five-stage automation maturity across supply chain, banking, insurance, and asset management — anchored on SAP & ISO 20022 Host-to-Host.",
      c4s1: "5-stage evolution", c4s2: "ISO 20022 H2H", c4s3: "IDP / OCR",
      c5Meta: "MULTI-AGENT ORCHESTRATION · FINOPS",
      c5Title: "Multi-Agent Orchestration & FinOps Eval",
      c5Desc: "Interactive fault-injection DAG trace, tiered LLM FinOps cost/latency simulator, and deterministic CI release-gate scorecard.",
      c5s1: "DAG Fault Injection", c5s2: "FinOps Circuit Breaker", c5s3: "CI Eval Gates",
      c6Meta: "AI COE · ERP MODERNIZATION · ROI",
      c6Title: "90-Day Enterprise AI CoE & ERP Blueprint",
      c6Desc: "Board-ready vertical architecture selector (Banking, Insurance, Conglomerate, Supply Chain, Public Sector), 30-60-90d PMO plan & CFO ROI modeler.",
      c6s1: "5 HK Verticals", c6s2: "30-60-90d RAID", c6s3: "CFO ROI Modeler",
      exploreLbl: "Explore Sandbox →",
      qInteractive: "Interactive view",
      qSdk: "Interactive + Python SDK",
      qBoard: "Board-ready printable",
      ossKicker: "RUNNABLE PROOF OF WORK · CI-VERIFIED PYTHON",
      ossTitle: "Open-Source Reference Architectures on GitHub",
      oss1Desc: "RBAC/ABAC retrieval filter, parameter-bound one-time HITL warrants, FinOps circuit breaker, eval harness & SHA-256 audit ledger.",
      oss2Desc: "Canonical-JSON HMAC delegation warrants, fleet-wide Human+Multi-NHI SoD conflict engine, Zero-Standing-Privilege JIT PAM & risk scorer.",
      oss3Desc: "XXE-hardened ISO 20022 pain.001/camt.053 codec, canonical SAP FI normalizer & confidence-gated AI reconciliation triage.",
      scopeSummary: "Confidentiality & Scope Notice",
      scopeBody: "Confidentiality & Scope Notice: All showcases, reference SDKs, and architectural blueprints on this site are anonymized, synthetic reference models. No proprietary source code, confidential employer documentation, live customer data, or personal PII is disclosed. Metrics and sample outputs are illustrative. Nothing here constitutes financial, investment, or legal advice.",
      langBtn: "繁體中文"
    },
    zh: {
      kicker: "香港 · 企業級 AI 與架構轉型高管作品集",
      title: "企業級 AI、解決方案架構與數碼轉型",
      subtitle: "16+ 年香港及亞太大型企業 AI 落地、雲端數據平台、SAP/ERP 現代化與金融合規 IAM/IGA/PAM 安全實戰",
      printBtn: "列印一頁簡報",
      ghBtn: "GitHub 開源架構 ↗",
      cred1: "香港大學計算機科學碩士 (HKU)",
      cred2: "Google Cloud 專業機器學習工程師",
      cred3: "PMP 及 PSM II 國際認證",
      cred4: "SAP 認證顧問 (FI/SD/ABAP) · IBM DBA",
      cred5: "1,500+ 雲端與 EIM 環境",
      cred6: "200+ API 整合 · ISO 20022 銀企直連",
      cred7: "香港本地三語 (粵 / 普 / 英)",
      lensKicker: "低摩擦高管崗位即時對齊器",
      lensTitle: "按目標職位賽道篩選 — 或直接貼上職位描述 (JD)",
      jdOpenBtn: "即時 JD 匹配分析器 ↓",
      tAll: "全部互動沙盒 (6)",
      tAi: "Agentic AI / GenAI 架構師",
      tIt: "資訊科技主管 / 數碼轉型總監",
      tEa: "首席企業架構 / SAP 與系統整合",
      tSec: "網絡安全 / IAM·IGA 與 AI 身份",
      tPmo: "IT PMO 總監 / AI 交付負責人",
      sampleLabel: "試用典型香港 80k–250k/月 職位範例：",
      smp1: "副首席技術官 / 企業 AI 架構師",
      smp2: "Agentic AI 與身份委託治理",
      smp3: "銀行 / 保險數碼轉型總監",
      smp4: "資訊科技主管 / SAP 及 ISO 20022",
      jdPlaceholder: "在此貼上任何香港 AI / 架構 / 資訊科技主管職位描述（支援英文、繁體或簡體中文），即時評估能力覆蓋、對應認證與互動沙盒...",
      analyzeBtn: "立即運行匹配分析",
      clearBtn: "重置",
      privacyNote: "100% 瀏覽器本地即時運算 — 絕不上傳任何 JD 資料。",
      showKicker: "零依賴互動式架構沙盒",
      showTitle: "六大可互動企業級架構展示",
      showMeta: "點擊任意卡片進入互動控制面與場景模擬",
      c1Meta: "高管決策匯報 · MICROSOFT TEAMS",
      c1Title: "AI 執行簡報儀表板",
      c1Desc: "面向 CEO 辦公室的即時營運快報儀表板，內置可側載 Microsoft Teams 調適型卡片與 KPI 異常摘要。",
      c1s1: "CEO 辦公室 SOP", c1s2: "Teams 調適型卡片", c1s3: "KPI 智能解讀",
      c2Meta: "AGENTIC 治理 · 安全護欄 POC",
      c2Title: "受控 Agentic AI 執行堆疊",
      c2Desc: "五層邊界受控 RAG 與工具執行架構：權限感知檢索、受限操作授權、人工審批門禁及全鏈路審計日誌。",
      c2s1: "五層控制邊界", c2s2: "權限感知 RAG", c2s3: "審計溯源鏈",
      c3Meta: "身份治理 · HKMA 合規 · NHI",
      c3Title: "IGA、PAM 與 AI Agent 身份治理",
      c3Desc: "金融級身份治理互動沙盒，涵蓋 JML 全生命週期、全域人機職責分離 (SoD)、零常駐特權及 AI Agent 委託授權。",
      c3s1: "JML 與全域 SoD", c3s2: "零常駐特權 PAM", c3s3: "AI Agent 與 NHI",
      c4Meta: "超自動化 · SAP · ISO 20022",
      c4Title: "超自動化與 ISO 20022 控制藍圖",
      c4Desc: "橫跨供應鏈、銀行、保險與資管的五階段自動化演進，聚焦 SAP 核心整合與 ISO 20022 銀企直連對帳。",
      c4s1: "五階段演進", c4s2: "ISO 20022 銀企直連", c4s3: "智能文檔 OCR/IDP",
      c5Meta: "多智能體編排 · FINOPS 評測",
      c5Title: "多智能體編排與 FinOps 評測系統",
      c5Desc: "互動式多智能體 DAG 故障注入追蹤、分層 LLM FinOps 成本／延遲模擬器及確定性 CI 發佈門禁評分卡。",
      c5s1: "DAG 故障注入", c5s2: "FinOps 成本熔斷", c5s3: "CI 發佈門禁",
      c6Meta: "AI COE · ERP 現代化 · 董事會 ROI",
      c6Title: "90 天企業 AI CoE 與 ERP 現代化藍圖",
      c6Desc: "面向董事會的行業架構選擇器（銀行、保險、綜合企業、供應鏈、公營機構）、30-60-90 天 PMO 路線圖及 CFO 級 ROI 模型。",
      c6s1: "五大香港行業", c6s2: "30-60-90 天 RAID", c6s3: "CFO 級 ROI 模型",
      exploreLbl: "進入互動沙盒 →",
      qInteractive: "互動展示",
      qSdk: "互動沙盒 + Python SDK",
      qBoard: "支援董事會簡報列印",
      ossKicker: "可運行工程佐證 · GITHUB CI 自動化測試驗證",
      ossTitle: "GitHub 旗艦開源參考架構庫",
      oss1Desc: "RBAC/ABAC 權限過濾檢索、參數綁定一次性人工審批憑證、FinOps 成本熔斷器、確定性評測及 SHA-256 防篡改審計帳本。",
      oss2Desc: "規範 JSON HMAC 委託憑證、全域人機複合 SoD 衝突檢測引擎、零常駐特權 JIT PAM 狀態機及行為風險評分模型。",
      oss3Desc: "防 XXE 加固 ISO 20022 pain.001/camt.053 解析器、SAP FI 規範化適配層及帶置信度門禁的 AI 對帳異常分流引擎。",
      scopeSummary: "保密與展示範圍聲明 (Scope Notice)",
      scopeBody: "保密與展示範圍聲明：本站所有互動沙盒、開源參考實作 SDK 與架構藍圖均為去識別化（Anonymized）之合成參考模型，絕不披露任何前僱主專有源碼、機密文件、真實客戶資料或個人私隱 (PII)。所有指標與輸出僅供架構演示，不構成任何財務、投資或法律建議。",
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
    {
      id: "agentic-ai",
      enName: "Agentic AI / LLM / RAG / ML",
      zhName: "Agentic AI / 大模型 / RAG 與機器學習",
      kws: ["ai", "agent", "agentic", "llm", "genai", "rag", "ml", "machine learning", "vertex", "openai", "azure ai", "databricks", "mlops", "ocr", "idp", "copilot", "finops", "eval", "python", "人工智能", "大模型", "智能體", "智能体", "生成式", "機器學習", "机器学习"]
    },
    {
      id: "it-leadership",
      enName: "IT Leadership & Digital Transformation",
      zhName: "資訊科技主管與數碼轉型領導",
      kws: ["head of it", "director", "cto", "cio", "vp", "svp", "avp", "digital transformation", "roadmap", "strategy", "stakeholder", "ceo", "board", "sop", "crm", "change management", "budget", "vendor", "數碼轉型", "数字化转型", "資訊科技主管", "科技總監", "信息科技", "戰略"]
    },
    {
      id: "enterprise-sap",
      enName: "Enterprise Architecture, SAP & Integration",
      zhName: "企業架構、SAP 與核心系統整合",
      kws: ["architect", "enterprise architecture", "solution architect", "sap", "erp", "successfactors", "api", "integration", "iso 20022", "payment", "banking", "cloud", "data lake", "etl", "dba", "azure", "aws", "gcp", "microservices", "企業架構", "企业架构", "解決方案架構", "系統整合", "银企直连", "銀企直連", "數據湖", "数据湖"]
    },
    {
      id: "cyber-iam",
      enName: "Cybersecurity, IAM/IGA/PAM & AI Identity",
      zhName: "網絡安全、IAM/IGA/PAM 與 AI 身份治理",
      kws: ["security", "cyber", "infosec", "iam", "iga", "pam", "identity", "delegation", "zero trust", "hkma", "compliance", "governance", "risk", "sod", "privilege", "audit", "sailpoint", "nhi", "網絡安全", "网络安全", "資訊安全", "信息安全", "身份治理", "金管局", "合規", "合规"]
    },
    {
      id: "pmo-delivery",
      enName: "PMO, Program & Agile Delivery",
      zhName: "IT PMO、項目群治理與敏捷交付",
      kws: ["pmo", "program", "programme", "project manager", "delivery", "pmp", "scrum", "agile", "raid", "cross-border", "team", "hong kong", "apac", "cantonese", "mandarin", "trilingual", "insurance", "wealth", "項目管理", "项目管理", "項目群", "敏捷", "交付", "粵語", "普通話"]
    }
  ];

  const ESC_MAP = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ESC_MAP[c]);

  let lang = "en";
  let activeTrack = "all";
  let isComposing = false;

  const briefEl = document.getElementById("trackBrief");
  const cards = Array.from(document.querySelectorAll(".project-card"));
  const pills = Array.from(document.querySelectorAll(".track-pill"));

  function renderTrack(trackKey) {
    activeTrack = TRACKS[trackKey] ? trackKey : "all";
    pills.forEach(p => {
      const sel = p.dataset.track === activeTrack;
      p.setAttribute("aria-selected", sel ? "true" : "false");
      p.setAttribute("tabindex", sel ? "0" : "-1");
    });
    const info = TRACKS[activeTrack][lang];
    briefEl.innerHTML = `
      <div>
        <h3>${esc(info.title)}</h3>
        <p>${esc(info.desc)}</p>
        <div class="track-links">
          <a href="${esc(info.repo)}" target="_blank" rel="noopener noreferrer">${esc(info.repoLabel)}</a>
        </div>
      </div>
      <div class="track-highlights">${info.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div>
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
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
      const k = el.getAttribute("data-i18n-placeholder");
      if (dict[k]) el.setAttribute("placeholder", dict[k]);
    });
    document.getElementById("langToggle").textContent = dict.langBtn;
    renderTrack(activeTrack);
    if (!jdResult.hasAttribute("hidden") && jdInput.value.trim()) {
      analyzeJD();
    }
  }

  pills.forEach((p, idx) => {
    p.addEventListener("click", () => renderTrack(p.dataset.track));
    p.addEventListener("keydown", (e) => {
      let next = null;
      if (e.key === "ArrowRight") next = (idx + 1) % pills.length;
      else if (e.key === "ArrowLeft") next = (idx - 1 + pills.length) % pills.length;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = pills.length - 1;
      if (next !== null) {
        e.preventDefault();
        pills[next].focus();
        renderTrack(pills[next].dataset.track);
      }
    });
  });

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
  jdInput.addEventListener("blur", () => { isComposing = false; });

  function hasKw(text, kw) {
    if (/[^\x00-\x7f]/.test(kw)) {
      return text.includes(kw);
    }
    const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`(^|[^a-z0-9])${escaped}(?=$|[^a-z0-9])`, "i").test(text);
  }

  function analyzeJD() {
    if (isComposing) return;
    const raw = (jdInput.value || "").trim().toLowerCase();
    if (!raw) {
      jdResult.setAttribute("hidden", "");
      return;
    }
    const scores = PILLARS.map(p => {
      const hits = p.kws.filter(kw => hasKw(raw, kw));
      const pct = Math.min(98, Math.round(32 + hits.length * 14));
      return { ...p, hits, pct: hits.length ? pct : 22 };
    }).sort((a, b) => b.pct - a.pct);

    const top = scores[0];
    const second = scores[1];
    const overall = Math.min(97, Math.round(top.pct * 0.62 + second.pct * 0.38));
    renderTrack(top.id);

    const trackMeta = TRACKS[top.id][lang];
    const isZh = lang === "zh";
    const sigList = [...new Set(scores.flatMap(s => s.hits))].slice(0, 12);
    jdResult.removeAttribute("hidden");
    jdResult.innerHTML = `
      <div class="jd-res-grid">
        <div class="jd-score-box">
          <strong>${overall}%</strong>
          <span>${overall >= 85 ? (isZh ? "S-FIT 高度契合" : "S-FIT ALIGNMENT") : (isZh ? "高度相關匹配" : "STRONG ALIGNMENT")}</span>
        </div>
        <div>
          <strong style="font-size:15px;color:#0b1f3a;">${isZh ? "核心匹配賽道：" : "Primary Match: "}${esc(trackMeta.title)}</strong>
          <p style="margin:4px 0 8px;font-size:12.5px;color:#334155;">${isZh ? "命中關鍵詞：" : "Matched signals: "}${sigList.map(x => `<code>${esc(x)}</code>`).join(", ") || (isZh ? "企業級架構與數碼轉型基線" : "Executive architecture & transformation baseline")}</p>
          <div class="jd-bars">
            ${scores.map(s => `
              <div class="jd-bar-row">
                <span>${esc(isZh ? s.zhName : s.enName)}</span>
                <div class="jd-bar-track"><div class="jd-bar-fill" style="width:${s.pct}%"></div></div>
                <strong>${s.pct}%</strong>
              </div>
            `).join("")}
          </div>
          <div class="track-links">
            <a href="${esc(trackMeta.repo)}" target="_blank" rel="noopener noreferrer">${esc(trackMeta.repoLabel)}</a>
            <a href="#projectGrid">${isZh ? "下方已高亮對應互動沙盒 ↓" : "Highlighted Live Sandboxes Below ↓"}</a>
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

  const hashMatch = location.hash.match(/track=([a-z-]+)/);
  renderTrack(hashMatch ? hashMatch[1] : "all");
})();
