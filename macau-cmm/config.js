// ============================================================================
// 單一設定檔 (Single Source of Truth)
// 所有非機密設定、儲存鍵前綴與 6 大分類 JSON 路徑均集中於此檔案管理
// ============================================================================
window.CONFIG = {
  APP_TITLE: "協和澳門醫學中心｜院感筆試智能題庫",
  APP_SUBTITLE: "招聘程序編號：CMM-PUMCH-TEM-066（技術管理人員－醫務行政人員［院內感染］）",
  STORAGE_PREFIX: "cmm_pumch_tem066_ipc_v1",
  FETCH_CACHE_MODE: "no-cache",
  CATEGORIES: [
    {
      id: "cat1",
      code: "分類一",
      title: "澳門醫療法規、協和制度與法定傳染病通報",
      desc: "第2/2004號法律《傳染病防治法》、SSM強制申報指南、第15/2023號法律、第83/2023號批示、個資法",
      targetCount: 25,
      jsonPath: "./data/cat1.json"
    },
    {
      id: "cat2",
      code: "分類二",
      title: "醫院感染基礎、標準預防與隔離技術",
      desc: "標準預防核心原則、手部衛生五個時刻、PPE穿脫順序、接觸／飛沫／空氣隔離及負壓病房規範",
      targetCount: 25,
      jsonPath: "./data/cat2.json"
    },
    {
      id: "cat3",
      code: "分類三",
      title: "重點部位醫院感染預防與控制（三大導管＋SSI）",
      desc: "CRBSI/CLABSI 集束化干預、CAUTI 導尿管評估、VAP 呼吸機肺炎預防、SSI 圍術期感控",
      targetCount: 20,
      jsonPath: "./data/cat3.json"
    },
    {
      id: "cat4",
      code: "分類四",
      title: "多重耐藥菌（MDRO）監測與抗生素管理（ASP）",
      desc: "抗生素管理計劃（ASP）行政協作、MRSA/VRE/CRE/CRAB 主動篩查、隔離解除與耐藥監測",
      targetCount: 20,
      jsonPath: "./data/cat4.json"
    },
    {
      id: "cat5",
      code: "分類五",
      title: "院感監測、流行病學調查與暴發（Outbreak）處置",
      desc: "醫院感染診斷界線、現患率調查（PPS）、疑似院感暴發識別與通報時限、三間分佈流調步驟",
      targetCount: 15,
      jsonPath: "./data/cat5.json"
    },
    {
      id: "cat6",
      code: "分類六",
      title: "消毒滅菌、職業暴露（針刺傷）及醫療廢物管理",
      desc: "Spaulding 器械分類與滅菌監測、血源性病原體職業暴露與 PEP、澳門醫療廢物分類轉運及培訓",
      targetCount: 15,
      jsonPath: "./data/cat6.json"
    }
  ]
};
