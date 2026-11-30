/**
 * 국내 인증 획득 현황 — 소프트웨어 품질인증(GS)과 AI 신뢰성 인증(AI-MASTER).
 * About의 4.2 섹션이 이 파일을 참조한다. 종류는 kind 로 나눈다 — 화면의
 * "GS 인증 1등급 N건" 같은 집계는 GS_CERTIFICATIONS 로 센다.
 *
 * 인증번호·등급·인증기관·인증연월일은 인증서 원본의 사실 정보라 표기를 그대로 옮긴다.
 * GS 인증은 공공 조달 자격·입찰 가점과 직결되므로 임의로 요약하지 않는다.
 */
export interface Certification {
    /** gs = 소프트웨어 품질인증(GS), ai = AI 신뢰성 인증(AI-MASTER) */
    kind: "gs" | "ai";
    /** 인증서에 적힌 소프트웨어 명칭 */
    name: string;
    nameEn: string;
    /** 인증번호 */
    no: string;
    /** 등급(GS) 또는 인증 유형(AI-MASTER) — 카드 배지에 그대로 쓴다 */
    grade: string;
    gradeEn: string;
    /** 인증기관 */
    agency: string;
    agencyEn: string;
    /** 인증연월일 */
    date: string;
    /** 무엇을 인증받았는지 대외 설명용 요약 */
    desc: string;
    descEn: string;
    /** 인증서 이미지 */
    cert: string;
    /** 인증서에 적힌 비고 */
    note?: string;
    noteEn?: string;
}

/** 인증일 최신순. */
export const CERTIFICATIONS: Certification[] = [
    {
        /* 인증서 원본(2026.11.27 발급) 기재 사항을 그대로 옮긴다. 인증서 인증 대상 표기는 「XGEN V1.0」이나, 화면 카드명은 「XGEN」으로 표기(요청). */
        kind: "ai",
        name: "XGEN",
        nameEn: "XGEN",
        no: "AIMST-GPO-2026001",
        grade: "AI-MASTER",
        gradeEn: "AI-MASTER",
        agency: "한국인공지능산업협회",
        agencyEn: "Korea Artificial Intelligence Industry Association",
        date: "2026.11.27",
        desc: "「AI-MASTER 인증 기준」에 따라 Trustworthy AI 원칙, 국제표준 권고사항, 국가 AI 윤리기준에 비추어 신뢰성·윤리성·강건성 측면에서 적합하다고 인증받았습니다.",
        descEn:
            "Certified under the AI-MASTER Certification Criteria as compliant in reliability, ethics, and robustness, assessed against Trustworthy AI principles, international standard recommendations, and the National AI Ethics Guidelines.",
        cert: "/cert/ai-master-aimst-gpo-2026001.webp",
        note: "AI 신뢰성 인증",
        noteEn: "AI reliability certification",
    },
    {
        kind: "gs",
        name: "XGEN",
        nameEn: "XGEN",
        no: "26-0296",
        grade: "1등급",
        gradeEn: "Grade 1",
        agency: "한국정보통신기술협회(TTA)",
        agencyEn: "Telecommunications Technology Association (TTA)",
        date: "2026.07.06",
        desc: "Agent·Workflow·Knowledge·Tool을 하나의 플랫폼에서 다루는 Enterprise AI 플랫폼. 기능 적합성과 성능 효율성, 신뢰성, 보안성을 국제표준(ISO/IEC 25000)에 따라 시험받았습니다.",
        descEn:
            "An enterprise AI platform that brings agents, workflows, knowledge, and tools together. Tested for functional suitability, performance efficiency, reliability, and security against ISO/IEC 25000.",
        cert: "/cert/gs-26-0296.webp",
    },
    {
        kind: "gs",
        name: "X2BEE V1.1",
        nameEn: "X2BEE V1.1",
        no: "23-0001",
        grade: "1등급",
        gradeEn: "Grade 1",
        agency: "한국산업기술시험원(KTL)",
        agencyEn: "Korea Testing Laboratory (KTL)",
        date: "2023.01.20",
        desc: "상품 등록과 주문, 결제, 정산, 고객서비스까지 온라인 쇼핑몰 운영 업무를 하나의 플랫폼에서 처리하는 전자상거래 운영관리 지원 소프트웨어입니다.",
        descEn:
            "Commerce operations software that handles product registration, orders, payment, settlement, and customer service on a single platform.",
        cert: "/cert/gs-23-0001.webp",
        note: "인증품목명: 전자상거래 운영관리 지원소프트웨어",
        noteEn: "Certified category: commerce operations support software",
    },
    {
        kind: "gs",
        name: "전자상거래 고객 행동 실시간 분석을 통한 BI 알람 v1.0",
        nameEn: "Real-time BI Alarm for EC customer behavior data analysis v1.0",
        no: "16-0487",
        grade: "1등급",
        gradeEn: "Grade 1",
        agency: "한국정보통신기술협회(TTA)",
        agencyEn: "Telecommunications Technology Association (TTA)",
        date: "2016.12.26",
        desc: "온라인 쇼핑몰 이용 고객의 행동 데이터를 실시간 분석해 구매 가능성과 이탈 징후, 탐색 패턴 등 고객 유형을 자동 분류하고 알림을 제공하는 BI 기반 고객 행동 분석 솔루션입니다.",
        descEn:
            "A BI-based behavior analytics solution that classifies shoppers in real time by purchase likelihood, churn signals, and browsing patterns, then raises alerts.",
        cert: "/cert/gs-16-0487.webp",
        note: "회사명 변경으로 인한 재발행 (변경 전: 이십일스토어아이앤씨)",
        noteEn: "Reissued following a company name change (previously 21Store I&C)",
    },
];

/** GS 인증만 — "GS 인증 1등급 N건" 집계용. */
export const GS_CERTIFICATIONS = CERTIFICATIONS.filter((cert) => cert.kind === "gs");

/** 홈과 제품 페이지에서도 동일한 XGEN 인증 정보를 사용한다. */
export const XGEN_GS_CERTIFICATION = GS_CERTIFICATIONS.find((cert) => cert.name === "XGEN")!;

/** XGEN AI-MASTER 인증 */
export const XGEN_AI_MASTER_CERTIFICATION = CERTIFICATIONS.find((cert) => cert.kind === "ai")!;
