/* ==========================================================================
   Modern Profile Landing Page — Agung Nugroho Dwi Santoso
   Data & Interactive UI Logic (Vanilla ES6 JS)
   All content matches https://agungnds.github.io/ 100% verbatim.
   ========================================================================== */

const CAREER_DATA = [
  {
    company: "PT. Sumber Alfaria Trijaya",
    period: "Sep 2016 - Des 2016",
    role: "IT Staff",
    img: "img/alfa.png",
    current: false
  },
  {
    company: "PT. Konsulindo Informatika Perdana",
    period: "Jan 2017 - Mar 2022",
    role: "SAP ABAP Programmer & PI/PO Consultant",
    img: "img/perdana.png",
    current: false
  },
  {
    company: "PT. Wilmar Consultancy Services",
    period: "Aug 2021 - Dec 2021",
    role: "SAP ABAP Programmer",
    img: "img/wcs.png",
    current: false
  },
  {
    company: "PT. Atreus Global",
    period: "Mar 2022 - Mar 2023",
    role: "SAP ABAP Programmer & PI/PO Consultant",
    img: "img/ag.png",
    current: false
  },
  {
    company: "PT. Trimitra Sistem Solusindo",
    period: "Mar 2023 - Mar 2026",
    role: "SAP ABAP Programmer & PI/PO Consultant",
    img: "img/tms.png",
    current: false
  },
  {
    company: "PT. MEDCO ENERGI INTERNASIONAL",
    period: "Apr 2026 - Now",
    role: "SAP ABAP Programmer",
    img: "img/medco.png",
    current: true
  }
];

const SAP_EXPERIENCE_DATA = [
  {
    company: "PT. KIMIA FARMA APOTEK",
    period: "Feb 2017 - Sep 2017",
    role: "FI data migration",
    projectType: "SAP Implementation s4hana",
    img: "img/kfa.png",
    tags: ["impl", "abap", "s4hana"],
    tasks: [
      "Provide support and consulting services to FI user",
      "Cleansing data with ms.Excel",
      "Upload data with LSMW or Zprogram"
    ]
  },
  {
    company: "PT. PELABUHAN INDONESIA 1",
    period: "May 2018 - Dec 2018",
    role: "PI consultant and ABAPer",
    projectType: "Implementation interface 3rd system",
    img: "img/pelindo1.png",
    tags: ["abap", "pi", "impl"],
    tasks: [
      "Implementation system interface of ERP PT. Pelindo 1 with 3rd party (Bank BRI).",
      "Develop PI scenario synchronously (Host to Host)",
      "Develop object PI in repository and directory",
      "Create Functional specification design / FSD",
      "Create document presentation UT (PI)",
      "Doing UT (PI)",
      "Training the trainer about Interface in PI",
      "Handling issue about zprogram after go live"
    ]
  },
  {
    company: "PT. NIRAMAS UTAMA",
    period: "Feb 2019",
    role: "ABAPer",
    projectType: "",
    img: "img/inaco.png",
    tags: ["abap"],
    tasks: [
      "Create program report ALV (MM)"
    ]
  },
  {
    company: "PT. INDOSAT",
    period: "Feb 2019 - Jun 2019",
    role: "ABAPer",
    projectType: "Implementation interface 3rd system",
    img: "img/isat.png",
    tags: ["abap", "impl"],
    tasks: [
      "Implementation system interface of vendor master INDOSAT with 3rd party (iValua)",
      "Create program interface asynchronously flatfile",
      "Create some program custom report (MM)",
      "Create program auto email notification (MM)",
      "Create program interface validation (MM)"
    ]
  },
  {
    company: "PT. BANK MANDIRI",
    period: "Jun 2019 - Jan 2020",
    role: "ABAPer",
    projectType: "",
    img: "img/mandiri.png",
    tags: ["abap"],
    tasks: [
      "Enhance standard program of Mandiri",
      "Create download program to excel file (HR)",
      "Create program auto email notification with attachment excel file (HR)",
      "Create program email to send encrypted pdf file (HR)"
    ]
  },
  {
    company: "PT. TERMINAL TELUK LAMONG",
    period: "Jan 2020",
    role: "PI consultant",
    projectType: "",
    img: "img/teluklamong.png",
    tags: ["pi"],
    tasks: [
      "Training the trainer about Interface in PI"
    ]
  },
  {
    company: "PT. TIMAH",
    period: "Jun 2020 - Mar 2021",
    role: "ABAPer and PI consultant",
    projectType: "Implementation interface 3rd system",
    img: "img/timah.png",
    tags: ["abap", "pi", "impl"],
    tasks: [
      "Implementation system interface of ERP PT. Timah with 3rd party (SIPRO)",
      "Create program interface (MM)",
      "Create scenario in PI",
      "Solve issue in PI"
    ]
  },
  {
    company: "PT. BANK MANDIRI",
    period: "Dec 2020 - Feb 2021",
    role: "PI consultant",
    projectType: "Implementation interface 3rd system",
    img: "img/mandiri.png",
    tags: ["pi", "impl"],
    tasks: [
      "Implementation system interface of ERP PT. Bank Mandiri with 3rd party (CLM Documentum)",
      "Develop object PI in repository and directory (REST)",
      "Create Functional specification design"
    ]
  },
  {
    company: "PT. TERMINAL TELUK LAMONG",
    period: "Jan 2021",
    role: "PI consultant",
    projectType: "",
    img: "img/teluklamong.png",
    tags: ["pi"],
    tasks: [
      "Training the trainer about Interface in PI (second time)"
    ]
  },
  {
    company: "PT. BIO INTI AGRINDO",
    period: "Aug 2021",
    role: "ABAPer",
    projectType: "",
    img: "img/bia.png",
    tags: ["abap"],
    tasks: [
      "Create some FM program (HR)",
      "Support after golive (handling some issue)"
    ]
  },
  {
    company: "PT. GLOBAL AMINES INDONESIA",
    period: "Aug 2021 - Nov 2021",
    role: "ABAPer",
    projectType: "",
    img: "img/gai.png",
    tags: ["abap"],
    tasks: [
      "Enhance some program report SAPscript (SD)",
      "Enhance program CSV download (FI)",
      "Enhance program document numbering (FI)"
    ]
  },
  {
    company: "PT. MANDAU CIPTA TENAGA NUSANTARA",
    period: "Sep 2021",
    role: "ABAPer",
    projectType: "",
    img: "img/mctn.png",
    tags: ["abap"],
    tasks: [
      "Enhance smartform program (MM)"
    ]
  },
  {
    company: "PT. DHARMA SATYA NUSANTARA",
    period: "Oct 2021",
    role: "ABAPer",
    projectType: "",
    img: "img/dsn.png",
    tags: ["abap"],
    tasks: [
      "Create some smartform program (FI, PP)",
      "Enhance standard program (PP)"
    ]
  },
  {
    company: "PT. DHARMA POLIMETAL",
    period: "Oct 2021",
    role: "ABAPer",
    projectType: "",
    img: "img/dharma.png",
    tags: ["abap"],
    tasks: [
      "Create report program ALV (FI)"
    ]
  },
  {
    company: "PT. BAKRIE SUMATRA PLANTATIONS",
    period: "Nov 2021",
    role: "ABAPer",
    projectType: "SAP CH Implementation",
    img: "img/bsp.png",
    tags: ["abap", "impl"],
    tasks: [
      "Implementation SAP CH Modul",
      "Create report program Table Control (CH)",
      "Create program upload (CH)",
      "Create FM program (CH)",
      "Enhance program (CH)"
    ]
  },
  {
    company: "PT. PERUSAHAAN LISTRIK NEGARA",
    period: "Dec 2021 - April 2022",
    role: "ABAPer",
    projectType: "",
    img: "img/pln.png",
    tags: ["abap"],
    tasks: [
      "Create interface program (REST)",
      "Create report program ALV (MM)",
      "Enhance report program (HR)",
      "Create smartform program (HR)",
      "Create upload program (HR)"
    ]
  },
  {
    company: "PT. TERMINAL TELUK LAMONG",
    period: "May 2022",
    role: "ABAPer",
    projectType: "",
    img: "img/teluklamong.png",
    tags: ["abap"],
    tasks: [
      "Create report program ALV (CM)"
    ]
  },
  {
    company: "PT. TRIATRA SINERGIA PRATAMA",
    period: "May 2022 - August 2022",
    role: "ABAPer",
    projectType: "",
    img: "img/triatra.png",
    tags: ["abap"],
    tasks: [
      "Create report program ALV (SD)",
      "Enhance smartform program (SD)",
      "Enhance standard program (SD)",
      "Create interface program (FTP)",
      "Create program merge file AL11",
      "Create LSMW"
    ]
  },
  {
    company: "PT. ELECTRONIC CITY INDONESIA",
    period: "July 2022 - August 2022",
    role: "ABAPer and PI Consultant",
    projectType: "",
    img: "img/ec.png",
    tags: ["abap", "pi"],
    tasks: [
      "Training PI user key",
      "Create LSMW",
      "Create interface program (FTP)",
      "Enhance report program (MM)"
    ]
  },
  {
    company: "PT. MITSUBISHI CHEMICAL INDONESIA",
    period: "August 2022 - February 2023",
    role: "ABAPer",
    projectType: "HR Implementation",
    img: "img/mcci.png",
    tags: ["abap", "impl", "s4hana"],
    tasks: [
      "Create report program ALV (HR)",
      "Create smartforms program (HR)",
      "Create upload program infotype (HR)",
      "Create auto email notification program with attchment excel and pdf file (HR)",
      "Create custom workflow (HR)",
      "Create interface program (FTP)",
      "Create download program (CSV)",
      "Create program payslip send encrypted pdf by email (HR)",
      "Enhance standard program (HR)",
      "Enhance adobe form (HR)"
    ]
  },
  {
    company: "PT. DAYAK MEMBANGUN PRATAMA",
    period: "March 2023 - June 2023",
    role: "ABAPer",
    projectType: "SAP Implementation s4Hana",
    img: "img/dmp.png",
    tags: ["abap", "impl", "s4hana"],
    tasks: [
      "Create report program ALV (PP, MM)",
      "Create enhancement program (PP, PM)",
      "Create smartforms program (MM, FI)"
    ]
  },
  {
    company: "PT. BERLIAN DUTA ENERGY",
    period: "March 2022 - July 2022",
    role: "ABAPer",
    projectType: "SAP Implementation s4Hana",
    img: "img/bde.png",
    tags: ["abap", "impl", "s4hana"],
    tasks: [
      "Create report program ALV (MM, PM)",
      "Create enhancement program (MM, PM)",
      "Create smartforms program (MM, FI, PM)"
    ]
  },
  {
    company: "PT. CITRA BORNEO UTAMA",
    period: "July 2023 - Now",
    role: "ABAPer",
    projectType: "SAP Implementation s4Hana",
    img: "img/cbu.png",
    tags: ["abap", "impl", "s4hana"],
    tasks: [
      "Create report program ALV (MM, PM, PP, QM, FI)",
      "Create smartforms program (MM, PM, QM, FI, SD)",
      "Create upload program using excel, csv, BDC, BAPI (MM, PM, PP)",
      "Create interface program using REST and FTP (MM, SD)",
      "Create auto email notification program with attachment excel file (MM, SD)",
      "Create enhancement program (PM, QM, SD)"
    ]
  },
  {
    company: "PT. Tripatra",
    period: "December 2023",
    role: "ABAPer and PI Consultant",
    projectType: "",
    img: "img/tripatra.png",
    tags: ["abap", "pi"],
    tasks: [
      "Analysis and solving PI Issue"
    ]
  },
  {
    company: "PT. HILLCON JAYA SAKTI",
    period: "January 2024 - June 2024",
    role: "ABAPer",
    projectType: "SAP Implementation s4Hana",
    img: "img/hillcon.png",
    tags: ["abap", "impl", "s4hana"],
    tasks: [
      "Create report program ALV (FI)",
      "Create upload program using bapi (MM)",
      "Create smartforms program (MM, WM)",
      "Enhancement standard program sales order, outbond delivery, contracts, quotation, billing doc"
    ]
  },
  {
    company: "PT. RIUNG MITRA LESTARI",
    period: "February 2024 - April 2024",
    role: "ABAPer",
    projectType: "",
    img: "img/rml.png",
    tags: ["abap"],
    tasks: [
      "Create report program (PP)",
      "Create upload program (PP)",
      "Create enhancement program (CO, HR)",
      "Create program notification email (HR)"
    ]
  },
  {
    company: "PT. Sumber Tani Agung",
    period: "July 2024 - March 2026",
    role: "ABAPer",
    projectType: "SAP Implementation s4Hana",
    img: "img/sta.png",
    tags: ["abap", "impl", "s4hana"],
    tasks: [
      "Create enhancement program weight bridge (MM, SD, PP)",
      "Create report program (PP, MM, SD, QM, PM)",
      "Create interface program weight bridge using REST API (MM, SD)",
      "Create smartform program (SD, PP)",
      "Create upload program (PP, QM)",
      "Create proram email notification (MM)",
      "Enhancement standard program (PM)"
    ]
  },
  {
    company: "PT. ASAHIMAS CHEMICAL",
    period: "March 2025 - September 2025",
    role: "ABAPer",
    projectType: "SAP Implementation WM",
    img: "img/asc.png",
    tags: ["abap", "impl"],
    tasks: [
      "Create ITS Mobile Scanner",
      "Create program smartform (WM, MM)",
      "Create program report (WM, MM)",
      "Create program interface (MM)"
    ]
  },
  {
    company: "PT. SINAR TERANG MANDIRI",
    period: "March 2025 - December 2025",
    role: "ABAPer",
    projectType: "SAP Implementation s4Hana",
    img: "img/stm.png",
    tags: ["abap", "impl", "s4hana"],
    tasks: [
      "Create enhancement approval with digital signature and notification email(MM)",
      "Create program report (MM)",
      "Create exit add popup field before save(FI)"
    ]
  },
  {
    company: "PT. KALDU SARI NABATI INDONESIA",
    period: "December 2025 - March 2026",
    role: "ABAPer",
    projectType: "SAP Upgrade s4Hana version",
    img: "img/nabati.png",
    tags: ["abap", "s4hana"],
    tasks: [
      "Create program report ALV: report row data of table",
      "Help Basis to apply sap notes",
      "Enhance standard program"
    ]
  },
  {
    company: "PT. MEDCO ENERGI INTERNASIONAL",
    period: "April 2026 - Now",
    role: "ABAPer",
    projectType: "SAP Upgrade ECC to s4Hana",
    img: "img/medco.png",
    tags: ["abap", "s4hana"],
    tasks: [
      "Create program report ALV for data migration module FI (REFX, Treasury)",
      "Create program export csv & excel for data migration module FI (REFX, Treasury)",
      "Create program cutback proofing",
      "Enhance F110 to concatenate account number length more than 18 char"
    ]
  },
  {
    company: "Coming Soon .....",
    comingSoon: true,
    tags: []
  },
  {
    company: "Coming Soon .....",
    comingSoon: true,
    tags: []
  }
];

const PROJECTS_DATA = [
  {
    id: "siposrestoranai",
    title: "SISTEM INFORMASI POINT OF SALES RESTAURANT TER INTEGRASI DAPUR",
    thumb: "img/siposrestoranai/siposrestoranai1.png",
    liveUrl: "https://sipos-restoran-ai.vercel.app/",
    technologies: [
      "PHP",
      "Laravel",
      "MySQL",
      "AI Powered"
    ],
    slides: [
      "img/siposrestoranai/siposrestoranai1.png",
      "img/siposrestoranai/siposrestoranai2.png",
      "img/siposrestoranai/siposrestoranai3.png",
      "img/siposrestoranai/siposrestoranai4.png",
      "img/siposrestoranai/siposrestoranai5.png",
      "img/siposrestoranai/siposrestoranai6.png",
      "img/siposrestoranai/siposrestoranai7.png",
      "img/siposrestoranai/siposrestoranai8.png"
    ]
  },
  {
    id: "antrian",
    title: "SISTEM INFORMASI ANTRIAN PUBLIC",
    thumb: "img/antrian/antrian4.png",
    liveUrl: "https://antrean-pro.vercel.app/",
    technologies: [
      "PHP",
      "Laravel",
      "MySQL",
      "AI Powered"
    ],
    slides: [
      "img/antrian/antrian1.png",
      "img/antrian/antrian2.png",
      "img/antrian/antrian3.png",
      "img/antrian/antrian4.png",
      "img/antrian/antrian5.png",
      "img/antrian/antrian6.png",
      "img/antrian/antrian7.png"
    ]
  },
  {
    id: "futsal",
    title: "SISTEM PEMESANAN JADWAL LAPANGAN",
    thumb: "img/futsal/futsal1.png",
    liveUrl: "https://futsal-rental-web.vercel.app/",
    technologies: [
      "PHP",
      "Laravel",
      "MySQL",
      "AI Powered"
    ],
    slides: [
      "img/futsal/futsal1.png",
      "img/futsal/futsal2.png",
      "img/futsal/futsal3.png",
      "img/futsal/futsal4.png",
      "img/futsal/futsal5.png",
      "img/futsal/futsal6.png",
      "img/futsal/futsal7.png",
      "img/futsal/futsal8.png",
      "img/futsal/futsal9.png"
    ]
  },
  {
    id: "sipos",
    title: "SISTEM INFORMASI POINT OF SALES RESTAURANT",
    thumb: "img/sipos/Screenshot (363).png",
    technologies: [
      "PHP",
      "Code Igniter",
      "MySQL",
      "Javascript",
      "Bootstrap CSS",
      "Admin Template"
    ],
    slides: [
      "img/sipos/Screenshot (363).png",
      "img/sipos/Screenshot (364).png",
      "img/sipos/Screenshot (365).png",
      "img/sipos/Screenshot (366).png",
      "img/sipos/Screenshot (367).png",
      "img/sipos/Screenshot (369).png",
      "img/sipos/Screenshot (361).png",
      "img/sipos/Screenshot (362).png",
      "img/sipos/Screenshot (368).png"
    ]
  },
  {
    id: "perpus",
    title: "SISTEM INFORMASI PERPUSTAKAAN ONLINE",
    thumb: "img/perpus/Screenshot (307).png",
    technologies: [
      "PHP",
      "Native",
      "MySQL",
      "Javascript",
      "Bootstrap CSS"
    ],
    slides: [
      "img/perpus/Screenshot (307).png",
      "img/perpus/Screenshot (309).png",
      "img/perpus/Screenshot (310).png",
      "img/perpus/Screenshot (311).png",
      "img/perpus/Screenshot (312).png",
      "img/perpus/Screenshot (313).png",
      "img/perpus/Screenshot (314).png",
      "img/perpus/Screenshot (316).png"
    ]
  },
  {
    id: "gis",
    title: "SISTEM INFORMASI GEOGRAFIS PARIWISATA KABUPATEN PACITAN",
    thumb: "img/gis/Screenshot (297).png",
    technologies: [
      "PHP",
      "Native",
      "MySQL",
      "Javascript",
      "Bootstrap CSS",
      "Google Maps API"
    ],
    slides: [
      "img/gis/Screenshot (297).png",
      "img/gis/ss1.png",
      "img/gis/ss2.png",
      "img/gis/ss3.png",
      "img/gis/Screenshot (298).png",
      "img/gis/Screenshot (299).png",
      "img/gis/Screenshot (300).png",
      "img/gis/Screenshot (301).png",
      "img/gis/Screenshot (302).png",
      "img/gis/Screenshot (303).png",
      "img/gis/Screenshot (304).png",
      "img/gis/Screenshot (305).png",
      "img/gis/Screenshot (306).png",
      "img/gis/ss4.png",
      "img/gis/ss5.png",
      "img/gis/ss6.png"
    ]
  },
  {
    id: "surat",
    title: "SISTEM INFORMASI SURAT BADAN PENGAWAS KEUANGAN MAKASAR",
    thumb: "img/sisurat/Screenshot (360).png",
    technologies: [
      "PHP",
      "Code Igniter",
      "MySQL",
      "Javascript",
      "Bootstrap CSS",
      "Admin Template"
    ],
    slides: [
      "img/sisurat/Screenshot (360).png",
      "img/sisurat/Screenshot (351).png",
      "img/sisurat/Screenshot (349).png",
      "img/sisurat/Screenshot (346).png",
      "img/sisurat/Screenshot (352).png",
      "img/sisurat/Screenshot (355).png",
      "img/sisurat/Screenshot (357).png",
      "img/sisurat/Screenshot (354).png",
      "img/sisurat/Screenshot (358).png",
      "img/sisurat/Screenshot (359).png"
    ]
  },
  {
    id: "siitiket",
    title: "SISTEM INFORMASI IT TIKECTING ISSUE",
    thumb: "img/itiket/itiket_x2.png",
    technologies: [
      "AppSheet",
      "GoogleSheet"
    ],
    slides: [
      "img/itiket/itiket_x1.png",
      "img/itiket/itiket_x2.png",
      "img/itiket/itiket_x3.png"
    ]
  },
  {
    id: "botteleuang",
    title: "BOT TELEGRAM PENCATATAN UANG",
    thumb: "img/bottelekeuangan/1.jpg",
    technologies: [
      "Telegram Bot",
      "GoogleSheet",
      "Javascript"
    ],
    slides: [
      "img/bottelekeuangan/1.jpg",
      "img/bottelekeuangan/2.jpg",
      "img/bottelekeuangan/3.jpg"
    ]
  },
  {
    id: "gudang",
    title: "SISTEM INFORMASI LOGISTIK GUDANG",
    thumb: "img/loggudang/Screenshot (322).png",
    technologies: [
      "PHP",
      "Native",
      "MySQL",
      "Bootstrap CSS"
    ],
    slides: [
      "img/loggudang/Screenshot (322).png",
      "img/loggudang/Screenshot (323).png",
      "img/loggudang/Screenshot (324).png",
      "img/loggudang/Screenshot (325).png"
    ]
  },
  {
    id: "ecommerce",
    title: "WEB ECOMMERCE BAJU FUTSAL",
    thumb: "img/ecommerce/1.png",
    technologies: [
      "PHP",
      "Native",
      "MySQL",
      "Bootstrap CSS"
    ],
    slides: [
      "img/ecommerce/1.png",
      "img/ecommerce/2.png",
      "img/ecommerce/3.png",
      "img/ecommerce/4.png",
      "img/ecommerce/5.png",
      "img/ecommerce/6.png",
      "img/ecommerce/7.png",
      "img/ecommerce/8.png",
      "img/ecommerce/9.png",
      "img/ecommerce/10.png",
      "img/ecommerce/11.png"
    ]
  },
  {
    id: "crud",
    title: "SISTEM INFORMASI INPUT DATA SEKOLAH SEDERHANA",
    thumb: "img/crudsiswa/Screenshot (317).png",
    technologies: [
      "PHP",
      "Native",
      "MySQL",
      "Bootstrap CSS"
    ],
    slides: [
      "img/crudsiswa/Screenshot (317).png",
      "img/crudsiswa/Screenshot (318).png",
      "img/crudsiswa/Screenshot (319).png",
      "img/crudsiswa/Screenshot (320).png",
      "img/crudsiswa/Screenshot (321).png"
    ]
  }
];

/* Escape HTML utility */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* Encode image path safely (handles spaces & parentheses in filenames) */
function safeImgPath(path) {
  return path
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");
}

/* Render Career Cards */
function renderCareer() {
  const grid = document.getElementById("careerGrid");
  if (!grid) return;

  grid.innerHTML = CAREER_DATA.map((item) => `
    <article class="glass-card career-card reveal ${item.current ? "is-current" : ""}">
      <div class="career-logo-plate">
        <img src="${safeImgPath(item.img)}" alt="${escapeHtml(item.company)}" loading="lazy" />
      </div>
      <div class="career-info">
        <h3 class="career-company">${escapeHtml(item.company)}</h3>
        <div class="career-period-row">
          <span class="career-period">
            ${item.current ? '<span class="live-dot" aria-hidden="true"></span>' : ""}
            ${escapeHtml(item.period)}
          </span>
        </div>
        <p class="career-role">${escapeHtml(item.role)}</p>
      </div>
    </article>
  `).join("");
}

/* Render SAP Experience Cards */
function renderSapExperience() {
  const grid = document.getElementById("sapGrid");
  if (!grid) return;

  const cardsHtml = SAP_EXPERIENCE_DATA.map((item, idx) => {
    const zoomDelay = (idx % 3) * 200;
    if (item.comingSoon) {
      return `
        <article class="glass-card sap-card coming-soon reveal-zoom" style="--zoom-delay: ${zoomDelay}ms" data-tags="" data-search="coming soon" data-index="${idx}">
          <div class="coming-soon-icon" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
          </div>
          <h3 class="sap-company">${escapeHtml(item.company)}</h3>
        </article>
      `;
    }

    let rawPeriod = (item.period || "").trim();
    let projectType = (item.projectType || "").trim();

    /* Support legacy "(Date) - ProjectType" format automatically */
    const legacyMatch = rawPeriod.match(/^\(([^)]+)\)\s*(?:-\s*(.+))?$/);
    if (legacyMatch) {
      rawPeriod = legacyMatch[1].trim();
      if (!projectType && legacyMatch[2]) {
        projectType = legacyMatch[2].trim();
      }
    }

    let roleText = (item.role || "").trim();
    const remainingTasks = (item.tasks || []).filter((t) => {
      if (!roleText && /^responsible\s+as\b/i.test(t.trim())) {
        roleText = t.trim();
        return false;
      }
      return true;
    });
    const cleanRole = roleText.replace(/^responsible\s*(?:as|:)\s*/i, "").trim();

    const searchBlob = `${item.company} ${rawPeriod} ${cleanRole} ${projectType} ${remainingTasks.join(" ")}`.toLowerCase();
    const tasksHtml = remainingTasks
      .map((t) => `<li>${escapeHtml(t)}</li>`)
      .join("");

    return `
      <article class="glass-card sap-card reveal-zoom" style="--zoom-delay: ${zoomDelay}ms" data-tags="${item.tags.join(",")}" data-search="${escapeHtml(searchBlob)}" data-index="${idx}">
        <div class="sap-card-top">
          <div class="sap-logo-plate">
            <img src="${safeImgPath(item.img)}" alt="${escapeHtml(item.company)}" loading="lazy" />
          </div>
          <div class="sap-title-wrap">
            <h3 class="sap-company">${escapeHtml(item.company)}</h3>
            <p class="sap-period">Period : ${escapeHtml(rawPeriod)}</p>
            ${cleanRole ? `<p class="sap-role">Responsible : ${escapeHtml(cleanRole)}</p>` : ""}
            ${projectType ? `<span class="sap-project-type">${escapeHtml(projectType)}</span>` : ""}
          </div>
        </div>
        <ul class="sap-tasks">
          ${tasksHtml}
        </ul>
      </article>
    `;
  }).join("");

  grid.innerHTML = cardsHtml + `
    <div id="sapEmptyState" class="sap-empty-state">
      Tidak ada pengalaman SAP yang cocok dengan pencarian tersebut.
    </div>
  `;
}

/* Render Projects Cards */
const INITIAL_VISIBLE_PROJECTS = 6;

function renderProjects() {
  const grid = document.getElementById("projectsGrid");
  const loadMoreWrap = document.getElementById("projectsLoadMoreWrap");
  const loadMoreBtn = document.getElementById("projectsLoadMoreBtn");
  if (!grid) return;

  grid.innerHTML = PROJECTS_DATA.map((proj, index) => {
    const techListHtml = proj.technologies
      .map((t) => `<li>• ${escapeHtml(t)}</li>`)
      .join("");
    const hiddenClass = index >= INITIAL_VISIBLE_PROJECTS ? "is-hidden" : "";

    return `
      <article class="glass-card project-card reveal ${hiddenClass}" id="card-${proj.id}">
        <div class="project-thumb-wrap" data-open-project="${index}" role="button" tabindex="0" aria-label="Buka galeri ${escapeHtml(proj.title)}">
          <img src="${safeImgPath(proj.thumb)}" alt="${escapeHtml(proj.title)}" loading="lazy" />
          <div class="project-thumb-overlay">
            <span class="shot-count-badge">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <circle cx="8.5" cy="8.5" r="1.5"></circle>
                <polyline points="21 15 16 10 5 21"></polyline>
              </svg>
              ${proj.slides.length} Screenshoot
            </span>
          </div>
        </div>
        <div class="project-body">
          <h3 class="project-title">${escapeHtml(proj.title)}</h3>
          <p class="project-tech-label">Using technologies:</p>
          <ul class="project-tech-list">
            ${techListHtml}
          </ul>
          ${
            proj.liveUrl
              ? `
          <div class="project-actions has-dual">
            <button type="button" class="project-cta" data-open-project="${index}">
              <span>View Screenshoot</span>
            </button>
            <a href="${escapeHtml(proj.liveUrl)}" target="_blank" rel="noopener noreferrer" class="project-cta project-cta-secondary">
              <span>Check this out</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                <polyline points="15 3 21 3 21 9"></polyline>
                <line x1="10" y1="14" x2="21" y2="3"></line>
              </svg>
            </a>
          </div>`
              : `
          <div class="project-actions">
            <button type="button" class="project-cta" data-open-project="${index}">
              <span>View Screenshoot</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
          </div>`
          }
        </div>
      </article>
    `;
  }).join("");

  if (loadMoreWrap) {
    if (PROJECTS_DATA.length <= INITIAL_VISIBLE_PROJECTS) {
      loadMoreWrap.classList.add("is-hidden");
    } else if (loadMoreBtn) {
      loadMoreBtn.addEventListener("click", () => {
        const hiddenCards = grid.querySelectorAll(".project-card.is-hidden");
        hiddenCards.forEach((card, idx) => {
          card.style.setProperty("--enter-delay", `${(idx % 3) * 110}ms`);
          card.classList.remove("is-hidden");
          card.classList.add("revealed", "load-more-enter");
          card.addEventListener(
            "animationend",
            () => {
              card.classList.remove("load-more-enter");
            },
            { once: true }
          );
        });
        loadMoreWrap.classList.add("is-hidden");
      });
    }
  }
}

/* SAP Filtering & Search */
function initSapFiltering() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const searchInput = document.getElementById("sapSearchInput");
  let activeFilter = "all";

  function applyFilter() {
    const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
    const cards = document.querySelectorAll(".sap-card");
    let visibleCount = 0;

    cards.forEach((card) => {
      const tags = (card.getAttribute("data-tags") || "").split(",").filter(Boolean);
      const searchText = card.getAttribute("data-search") || "";
      const isComingSoon = card.classList.contains("coming-soon");

      const matchesTag =
        activeFilter === "all" ||
        tags.includes(activeFilter);

      const matchesQuery =
        !query ||
        (!isComingSoon && searchText.includes(query)) ||
        (isComingSoon && "coming soon".includes(query));

      if (matchesTag && matchesQuery) {
        card.classList.remove("is-hidden");
        card.style.setProperty("--zoom-delay", `${(visibleCount % 3) * 140}ms`);
        card.classList.remove("zoom-in-enter");
        void card.offsetWidth;
        card.classList.add("revealed", "zoom-in-enter");
        visibleCount++;
      } else {
        card.classList.add("is-hidden");
      }
    });

    const emptyState = document.getElementById("sapEmptyState");
    if (emptyState) {
      emptyState.classList.toggle("visible", visibleCount === 0);
    }
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.getAttribute("data-filter") || "all";
      applyFilter();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", applyFilter);
  }
}

/* Lightbox Carousel Modal ("Screenshoot") */
function initLightbox() {
  const modal = document.getElementById("lightboxModal");
  const imgEl = document.getElementById("lightboxImg");
  const subtitleEl = document.getElementById("lightboxSubtitle");
  const counterEl = document.getElementById("lightboxCounter");
  const thumbsEl = document.getElementById("lightboxThumbs");
  const closeBtn = document.getElementById("lightboxClose");
  const prevBtn = document.getElementById("lightboxPrev");
  const nextBtn = document.getElementById("lightboxNext");

  if (!modal) return;

  let currentProject = null;
  let currentSlide = 0;
  let touchStartX = 0;

  function updateSlide(index) {
    if (!currentProject) return;
    const total = currentProject.slides.length;
    currentSlide = (index + total) % total;

    const slideSrc = safeImgPath(currentProject.slides[currentSlide]);
    imgEl.style.opacity = "0.35";
    imgEl.src = slideSrc;
    imgEl.alt = `${currentProject.title} - Screenshoot ${currentSlide + 1}`;
    imgEl.onload = () => {
      imgEl.style.opacity = "1";
    };

    counterEl.textContent = `${currentSlide + 1} / ${total}`;

    const thumbBtns = thumbsEl.querySelectorAll(".lightbox-thumb-btn");
    thumbBtns.forEach((btn, idx) => {
      const isActive = idx === currentSlide;
      btn.classList.toggle("active", isActive);
      if (isActive) {
        btn.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
      }
    });
  }

  function openProjectModal(projectIndex) {
    const proj = PROJECTS_DATA[projectIndex];
    if (!proj) return;
    currentProject = proj;
    currentSlide = 0;

    subtitleEl.textContent = proj.title;
    thumbsEl.innerHTML = proj.slides
      .map((src, idx) => `
        <button type="button" class="lightbox-thumb-btn ${idx === 0 ? "active" : ""}" data-slide-idx="${idx}" aria-label="Slide ${idx + 1}">
          <img src="${safeImgPath(src)}" alt="" loading="lazy" />
        </button>
      `)
      .join("");

    thumbsEl.querySelectorAll(".lightbox-thumb-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        updateSlide(Number(btn.getAttribute("data-slide-idx")));
      });
    });

    updateSlide(0);
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-open-project]");
    if (trigger) {
      openProjectModal(Number(trigger.getAttribute("data-open-project")));
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const focusedTrigger = document.activeElement && document.activeElement.closest("[data-open-project]");
      if (focusedTrigger && focusedTrigger.tagName !== "BUTTON") {
        openProjectModal(Number(focusedTrigger.getAttribute("data-open-project")));
      }
    }
    if (!modal.classList.contains("open")) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") updateSlide(currentSlide - 1);
    if (e.key === "ArrowRight") updateSlide(currentSlide + 1);
  });

  closeBtn.addEventListener("click", closeModal);
  prevBtn.addEventListener("click", () => updateSlide(currentSlide - 1));
  nextBtn.addEventListener("click", () => updateSlide(currentSlide + 1));

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  /* Touch Swipe Support */
  modal.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  modal.addEventListener("touchend", (e) => {
    const diff = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(diff) > 45) {
      updateSlide(diff > 0 ? currentSlide - 1 : currentSlide + 1);
    }
  }, { passive: true });
}

/* WhatsApp Form Handler (Exact original phone & template) */
function initWhatsAppForm() {
  const sendBtn = document.querySelector(".send_form");
  const nameInput = document.getElementById("wa_name");
  const messageInput = document.getElementById("wa_textarea");

  if (!sendBtn || !nameInput || !messageInput) return;

  sendBtn.addEventListener("click", (e) => {
    e.preventDefault();

    let walink = "https://web.whatsapp.com/send";
    const phone = "6285727696996";

    if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
      walink = "whatsapp://send";
    }

    const inputName = nameInput.value;
    const inputTextarea = messageInput.value;

    const whatsappUrl =
      walink +
      "?phone=" +
      phone +
      "&text=Hallo nama saya " +
      encodeURIComponent(inputName) +
      ",%0A%0A" +
      encodeURIComponent(inputTextarea) +
      "%0A";

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  });
}

/* Theme Switcher, Navbar ScrollSpy, Spotlight & Reveal Observer */
function initChromeAndEffects() {
  /* Theme Persistence (Default: Light) */
  const themeToggle = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("profile_theme_v2");
  const initialTheme = savedTheme === "dark" || savedTheme === "light" ? savedTheme : "light";
  document.documentElement.setAttribute("data-theme", initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = current === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("profile_theme_v2", next);
    });
  }

  /* Mobile Navigation Drawer */
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* Scroll Progress, Sticky Navbar, Back-to-top & Active Section Spy */
  const navbar = document.getElementById("navbar");
  const progressBar = document.getElementById("scrollProgress");
  const backToTop = document.getElementById("backToTop");
  const sections = document.querySelectorAll("section[id]");

  function onScroll() {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;

    if (progressBar) progressBar.style.width = `${progress}%`;
    if (navbar) navbar.classList.toggle("scrolled", scrollY > 20);
    if (backToTop) backToTop.classList.toggle("visible", scrollY > 480);

    let currentSectionId = "aboutme";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      if (scrollY >= top) {
        currentSectionId = sec.id;
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      link.classList.toggle("active", href === `#${currentSectionId}`);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* Card Mouse Spotlight Effect */
  document.addEventListener("mousemove", (e) => {
    const card = e.target.closest(".glass-card");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  }, { passive: true });

  /* IntersectionObserver Scroll Reveal */
  const revealElements = document.querySelectorAll(".reveal");
  const zoomElements = document.querySelectorAll(".reveal-zoom");

  zoomElements.forEach((el) => {
    el.addEventListener("animationend", () => {
      el.classList.remove("zoom-in-enter");
    });
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    revealElements.forEach((el) => observer.observe(el));

    const zoomObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target;
          if (entry.isIntersecting) {
            if (!el.classList.contains("revealed")) {
              el.classList.remove("zoom-in-enter");
              void el.offsetWidth;
              el.classList.add("revealed", "zoom-in-enter");
            }
          } else if (entry.boundingClientRect.top > window.innerHeight) {
            /* Reset when scrolled back above the card so scrolling down replays the zoom-in pop */
            el.classList.remove("revealed", "zoom-in-enter");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    zoomElements.forEach((el) => zoomObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("revealed"));
    zoomElements.forEach((el) => el.classList.add("revealed"));
  }
}

/* Bootstrap Page */
document.addEventListener("DOMContentLoaded", () => {
  renderCareer();
  renderSapExperience();
  renderProjects();
  initSapFiltering();
  initLightbox();
  initWhatsAppForm();
  initChromeAndEffects();
});
