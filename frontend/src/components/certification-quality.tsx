import Link from "next/link";
import { BadgeCheck, Check, ArrowRight, FileText, Newspaper } from "lucide-react";
import { getAllPosts, getPost } from "@/lib/blog";
import { XGEN_GS_CERTIFICATION, XGEN_AI_MASTER_CERTIFICATION } from "@/lib/certifications";
import { localeHref } from "@/lib/locale-path";
import type { Locale } from "@/lib/i18n";

/** AI-MASTER 인증 소식글(제품 소식) slug */
const AI_MASTER_POST_SLUG = "ai-master-certification";

const T: Record<
    Locale,
    {
        badgeDone: string;
        gsTitle: string;
        gsSub: string;
        gsAlt: string;
        gsBody: string;
        gsChips: string[];
        journeyTitle: string;
        amTitle: string;
        amSub: string;
        amAlt: string;
        amBody: string;
        amFacts: string[];
        /** AI-MASTER 평가 3축 — 인증 현황 목록의 표기 그대로(한·영 동일) */
        amChips: string[];
        /** 인증서 보기 — GS·AI-MASTER 카드 공통 */
        amCertLink: string;
        amPostLink: string;
        dateLabel: string;
        compareTitle: string;
        compare: { name: string; q: string; scope: string }[];
    }
> = {
    ko: {
        badgeDone: "획득 완료",
        gsTitle: "XGEN · GS인증 1등급",
        gsSub: "Good Software Certification · 최고 등급",
        gsAlt: "XGEN GS(Good Software) 인증 1등급 마크",
        gsBody: "XGEN이 국가 공인 소프트웨어 품질인증 GS(Good Software) 1등급을 획득했습니다. 제3자 시험기관(TTA)이 기능성·신뢰성·사용성 등 품질 전반을 시험해 최고 등급으로 검증했습니다.",
        gsChips: ["국가 공인 인증", "제3자 시험 · TTA", "최고 등급 · 1등급"],
        journeyTitle: "인증 여정 기록",
        amTitle: "XGEN · AI-MASTER 인증",
        amSub: "AI 신뢰성 인증 · AI 제품 부문",
        amAlt: "AI-MASTER CERTIFIED 인증 마크",
        amBody: "한국인공지능산업협회(AIIA)가 운영하는 민간 AI 신뢰성 인증 AI-MASTER를 받았습니다. 「AI-MASTER 인증 기준」에 따라 신뢰성·윤리성·강건성 측면에서 적합하다고 인증받았습니다.",
        amChips: ["Governance", "Process", "Outcome"],
        amFacts: [
            "평가 기준: EU Trustworthy AI 7대 원칙 · ISO/IEC 국제표준 · 국가 AI 윤리기준",
            "평가 영역: AI 거버넌스 · 제품 개발·운영 프로세스 · 시스템",
            "평가 방식: 문서·시험·데이터 기반 정량 평가, 시험기관 기술 검증과 전문가 심의",
        ],
        amCertLink: "인증서 보기",
        amPostLink: "인증 소식 읽기",
        dateLabel: "인증일",
        compareTitle: "두 인증이 확인하는 것",
        compare: [
            {
                name: "GS인증",
                q: "소프트웨어가 의도한 대로 동작하는가",
                scope: "기능 적합성 · 성능 효율성 · 신뢰성 · 보안성 (ISO/IEC 25000)",
            },
            {
                name: "AI-MASTER",
                q: "AI를 책임 있게 만들고 관리하는가",
                scope: "AI 거버넌스 · 개발·운영 프로세스 · 시스템",
            },
        ],
    },
    en: {
        badgeDone: "Awarded",
        gsTitle: "XGEN · GS certification, Grade 1",
        gsSub: "Good Software Certification · highest grade",
        gsAlt: "XGEN Grade 1 GS (Good Software) certification mark",
        gsBody: "XGEN has been awarded Grade 1 in GS (Good Software), Korea's national software quality certification. TTA, an accredited third-party laboratory, tested functionality, reliability, usability, and overall quality, and verified it at the highest grade.",
        gsChips: ["National certification", "Third-party testing · TTA", "Highest grade · Grade 1"],
        journeyTitle: "The certification journey",
        amTitle: "XGEN · AI-MASTER certification",
        amSub: "AI reliability certification · AI product category",
        amAlt: "AI-MASTER CERTIFIED mark",
        amBody: "XGEN has been awarded AI-MASTER, a private-sector AI reliability certification run by the Korea Artificial Intelligence Industry Association (AIIA). It was certified as compliant in reliability, ethics, and robustness under the AI-MASTER Certification Criteria.",
        amChips: ["Governance", "Process", "Outcome"],
        amFacts: [
            "Criteria: EU Trustworthy AI seven principles · ISO/IEC international standards · National AI Ethics Guidelines",
            "Scope: AI governance · product development and operations processes · system",
            "Method: quantitative assessment from documents, tests, and data, with technical verification by a testing lab and expert review",
        ],
        amCertLink: "View certificate",
        amPostLink: "Read the announcement",
        dateLabel: "Certified",
        compareTitle: "What each certification checks",
        compare: [
            {
                name: "GS certification",
                q: "Does the software work as intended?",
                scope: "Functional suitability · performance efficiency · reliability · security (ISO/IEC 25000)",
            },
            {
                name: "AI-MASTER",
                q: "Is the AI built and managed responsibly?",
                scope: "AI governance · development and operations processes · system",
            },
        ],
    },
};

/**
 * 인증·품질 — 획득한 GS인증 1등급과 AI-MASTER(2026.11.27)를 같은 무게의 2카드로,
 * 아래에 두 인증이 각각 무엇을 확인하는지 한 줄씩 비교한다.
 * AI-MASTER 설명은 인증서 원문과 보도자료(2026.11.30)에 적힌 범위만 옮긴다.
 * 제품 신뢰의 근거라 Product 페이지(/product/xgen/security#certification)에 렌더한다.
 * 표시 정보는 대외 공개 가능한 사실만(발급기관·심사 방식·상태); 사내 정보 제외.
 */
export function CertificationQuality({
    locale = "ko",
}: {
    locale?: Locale;
}) {
    const t = T[locale];
    // GS인증 여정 기록(태그: GS인증)을 최신순 최대 3개 — 투명성의 신뢰 근거.
    // 인증 여정 글은 한국어 원문뿐이라 영문판에서는 목록을 비운다.
    const gsPosts =
        locale === "en"
            ? []
            : getAllPosts()
                  .filter((p) => p.tags.includes("GS인증"))
                  .slice(0, 3);

    const gsChips = t.gsChips;
    const aiMasterFacts = t.amFacts;
    const am = XGEN_AI_MASTER_CERTIFICATION;
    // AI-MASTER 인증 소식글. 운영에서 draft 인 동안은 getPost 가 null 이라 링크를 숨긴다 — 발행되면 자동으로 노출.
    const amPost = getPost(AI_MASTER_POST_SLUG, locale);

    return (
        <div>
        <div className="grid gap-5 lg:grid-cols-2 lg:items-stretch">
            {/* GS인증 1등급 — 획득 */}
            <div className="flex flex-col overflow-hidden rounded-2xl border border-[#cfe0ff] bg-[linear-gradient(135deg,#f4f8ff_0%,#ffffff_60%)] p-7 sm:p-8">
                <div className="flex items-start justify-between gap-5">
                    <div className="min-w-0">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e7f6ee] px-3 py-1 text-[12.5px] font-bold text-[#1b8a4b]">
                            <BadgeCheck className="h-3.5 w-3.5" />
                            {t.badgeDone}
                        </span>
                        <h3 className="mt-3.5 text-[26px] font-bold leading-tight tracking-tight text-[var(--color-ink)]">
                            {t.gsTitle}
                        </h3>
                        <p className="mt-1 text-[14px] font-semibold text-[var(--color-ink-subtle)]">
                            {t.gsSub}
                        </p>
                    </div>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src="/gs-seal.png"
                        alt={t.gsAlt}
                        className="h-16 w-auto flex-none sm:h-28 drop-shadow-[0_10px_24px_rgba(20,60,120,0.18)]"
                    />
                </div>

                <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[var(--color-ink-muted)]">
                    {t.gsBody}
                </p>
                <p className="mt-3 text-[14px] font-semibold text-[var(--color-ink)]">
                    {locale === "ko" ? "인증번호" : "Certificate No."}: {XGEN_GS_CERTIFICATION.no}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                    {gsChips.map((c) => (
                        <span
                            key={c}
                            className="rounded-full border border-[var(--color-line)] bg-white px-3 py-1 text-[12.5px] font-semibold text-[var(--color-ink-muted)]"
                        >
                            {c}
                        </span>
                    ))}
                </div>

                {/* GS 인증서 원본 — AI-MASTER 카드와 같은 링크 형식 */}
                <a
                    href={XGEN_GS_CERTIFICATION.cert}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-5 inline-flex w-fit items-center gap-2 text-[14px] font-semibold text-[#2461d8] hover:underline"
                >
                    <FileText className="h-4 w-4" />
                    {t.amCertLink}
                    <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                </a>

                {gsPosts.length > 0 && (
                    <div className="mt-auto border-t border-[#dfeaff] pt-5">
                        <p className="text-[12.5px] font-bold uppercase tracking-wider text-[var(--color-ink-subtle)]">
                            {t.journeyTitle}
                        </p>
                        <ul className="mt-2.5 space-y-1.5">
                            {gsPosts.map((p) => (
                                <li key={p.slug}>
                                    <Link
                                        href={localeHref(locale, `/blog/${p.slug}`)}
                                        className="group flex items-center gap-2 text-[14px] leading-snug text-[var(--color-ink-muted)] transition hover:text-[#2461d8]"
                                    >
                                        <ArrowRight className="h-3.5 w-3.5 flex-none text-[var(--color-ink-subtle)] transition group-hover:translate-x-0.5 group-hover:text-[#2461d8]" />
                                        <span className="truncate">{p.title}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>

            {/* AI-MASTER — 획득 (2026.11.27) */}
            <div className="flex flex-col overflow-hidden rounded-2xl border border-[#cfe0ff] bg-[linear-gradient(135deg,#f4f8ff_0%,#ffffff_60%)] p-7 sm:p-8">
                <div className="flex items-start justify-between gap-5">
                    <div className="min-w-0">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e7f6ee] px-3 py-1 text-[12.5px] font-bold text-[#1b8a4b]">
                            <BadgeCheck className="h-3.5 w-3.5" />
                            {t.badgeDone}
                        </span>
                        <h3 className="mt-3.5 text-[26px] font-bold leading-tight tracking-tight text-[var(--color-ink)]">
                            {t.amTitle}
                        </h3>
                        <p className="mt-1 text-[14px] font-semibold text-[var(--color-ink-subtle)]">
                            {t.amSub}
                        </p>
                    </div>
                    {/* 인증서 원본 PDF에 들어 있는 AI-MASTER CERTIFIED 마크 */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src="/cert/ai-master-mark.png"
                        alt={t.amAlt}
                        width={113}
                        height={118}
                        className="h-16 w-auto flex-none sm:h-28"
                    />
                </div>

                <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[var(--color-ink-muted)]">
                    {t.amBody}
                </p>
                <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[14px] font-semibold text-[var(--color-ink)]">
                    <span>
                        {locale === "ko" ? "인증번호" : "Certificate No."}: {am.no}
                    </span>
                    <span>
                        {t.dateLabel}: {am.date}
                    </span>
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                    {t.amChips.map((c) => (
                        <span
                            key={c}
                            className="rounded-full border border-[var(--color-line)] bg-white px-3 py-1 text-[12.5px] font-semibold text-[var(--color-ink-muted)]"
                        >
                            {c}
                        </span>
                    ))}
                </div>

                <ul className="mt-5 space-y-2.5 border-t border-[#dfeaff] pt-4">
                    {aiMasterFacts.map((f) => (
                        <li
                            key={f}
                            className="flex items-start gap-2 text-[14px] leading-relaxed text-[var(--color-ink-muted)]"
                        >
                            <Check className="mt-1 h-3.5 w-3.5 flex-none text-[#2f7bff]" />
                            {f}
                        </li>
                    ))}
                </ul>

                <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-5">
                    <a
                        href={am.cert}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex w-fit items-center gap-2 text-[14px] font-semibold text-[#2461d8] hover:underline"
                    >
                        <FileText className="h-4 w-4" />
                        {t.amCertLink}
                        <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                    </a>
                    {amPost && (
                        <Link
                            href={localeHref(locale, `/blog/${amPost.slug}`)}
                            className="group inline-flex w-fit items-center gap-2 text-[14px] font-semibold text-[#2461d8] hover:underline"
                        >
                            <Newspaper className="h-4 w-4" />
                            {t.amPostLink}
                            <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                        </Link>
                    )}
                </div>
            </div>
        </div>

        {/* 두 인증이 확인하는 것 — GS는 제품 품질, AI-MASTER는 AI를 만들고 관리하는 체계 */}
        <div className="mt-5 rounded-2xl border border-[var(--color-line)] bg-white px-7 py-6">
            <p className="text-[12.5px] font-bold uppercase tracking-wider text-[var(--color-ink-subtle)]">
                {t.compareTitle}
            </p>
            <div className="mt-3 grid gap-4 md:grid-cols-2 md:gap-8">
                {t.compare.map((c, i) => (
                    <div key={c.name} className={i > 0 ? "border-t border-[var(--color-line)] pt-4 md:border-l md:border-t-0 md:pl-8 md:pt-0" : ""}>
                        <p className="text-[13px] font-bold text-[#2461d8]">{c.name}</p>
                        <p className="mt-1 text-[16px] font-bold tracking-tight text-[var(--color-ink)]">{c.q}</p>
                        <p className="mt-1 text-[13.5px] leading-relaxed text-[var(--color-ink-muted)]">{c.scope}</p>
                    </div>
                ))}
            </div>
        </div>
        </div>
    );
}
