import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { localeHref } from "@/lib/locale-path";

/**
 * 메인 히어로 1번 슬라이드(XGEN) 키 비주얼 아래 인증 마크 띠 — AI-MASTER · GS 1등급.
 * 두 마크 모두 남색 계열 원본이라 검정 바탕에서는 묻힌다. 색을 바꾸지 않고(인증 마크 원형 유지)
 * 작은 흰 판 위에 올려 어두운 히어로에서도 읽히게 한다. 띠 전체가 인증 상세로 가는 링크다.
 * 배경판 없이 키 비주얼 위에 바로 올린다. 글자는 옅은 그림자로 밝은 영상 구간에서도 읽히게 하고,
 * hover 때는 화살표만 오른쪽으로 움직인다.
 * 제품 페이지(variant="product")는 밝은 보라 영상 위라 로고가 묻혀서, 감싸는 쪽(why-xgen)이 화면 양 끝까지 가는
 * 어두운 반투명 띠(블러)를 깔고, 여기서는 내용만 가운데에 둔다.
 */
export function HeroCertMarks({ locale, variant = "home", compact = false }: { locale: Locale; variant?: "home" | "product"; compact?: boolean }) {
    const ko = locale === "ko";
    const product = variant === "product";
    const base = [
        {
            key: "gs",
            src: "/gs-seal.png",
            w: 394,
            h: 264,
            badge: false,
            alt: ko ? "XGEN GS 인증 1등급 마크" : "XGEN GS certification Grade 1 mark",
            title: ko ? "GS 인증 1등급" : "GS Grade 1",
            sub: product
                ? (ko ? "국가 공인 소프트웨어 품질인증" : "National software quality certification")
                : (ko ? "소프트웨어 품질인증" : "Software quality certification"),
        },
        {
            key: "am",
            // 제품 페이지는 QR·인증번호가 들어간 AI-MASTER 배지(자체 남색 바탕)를 쓴다. 메인용은 기존 마크 유지.
            src: product ? "/cert/ai-master-badge.webp" : "/cert/ai-master-mark.png",
            w: product ? 254 : 113,
            h: product ? 144 : 118,
            badge: product,
            alt: ko ? "XGEN AI-MASTER 인증 마크" : "XGEN AI-MASTER certification mark",
            title: "AI-MASTER",
            sub: product
                ? (ko ? "AI 플랫폼 영역 국내 최초 인증" : "First AI platform certified in Korea")
                : (ko ? "AI 신뢰성 인증" : "AI reliability certification"),
        },
    ];
    // 메인·제품 페이지 모두 AI-MASTER를 앞에 둔다. 제품 페이지는 홍보 카피(국내 최초)가 모바일에서도 보이게 한다.
    const items = [base[1], base[0]];

    return (
        <Link
            href={localeHref(locale, "/product/xgen/security#certification")}
            className={`group relative z-10 mx-auto ${compact ? "mt-0" : product ? "mt-10" : "mt-4"} flex w-fit max-w-full items-center gap-3 ${product ? "px-4 py-3 sm:px-6 sm:py-3.5" : "py-1 [text-shadow:0_1px_8px_rgba(3,7,18,0.55)]"} sm:gap-6 ${compact ? "" : product ? "sm:mt-12 lg:mt-8" : "sm:mt-6"}`}
            aria-label={ko ? `XGEN 인증 내용 보기: ${items.map((x) => `${x.title} ${x.sub}`).join(", ")}` : `View XGEN certifications: ${items.map((x) => `${x.title}, ${x.sub}`).join("; ")}`}
        >
            {items.map((it, i) => (
                <span key={it.key} className={`flex min-w-0 items-center gap-2 sm:gap-3 ${i > 0 ? "border-l border-white/15 pl-3 sm:pl-6" : ""}`}>
                    {it.badge ? (
                        // 배지는 자체 남색 바탕·둥근 모서리가 있어 흰 판 없이 GS 흰 판과 같은 높이(h-10/sm:h-12)로 둔다.
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={it.src} alt={it.alt} width={it.w} height={it.h} className="h-10 w-auto flex-none sm:h-12" />
                    ) : (
                        <span className="flex h-10 flex-none items-center justify-center rounded-lg bg-white px-1 sm:h-12 sm:px-1.5">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={it.src} alt={it.alt} width={it.w} height={it.h} className="h-7 w-auto sm:h-9" />
                        </span>
                    )}
                    <span className="min-w-0 leading-tight">
                        <span className="block whitespace-nowrap text-[13px] font-semibold text-white sm:text-[14px]">{it.title}</span>
                        <span className={`mt-0.5 text-[12.5px] ${product ? (it.key === "am" ? "block font-medium text-[#5fd0ff]" : "block text-white/65") : "hidden text-white/60 sm:block"}`}>{it.sub}</span>
                    </span>
                </span>
            ))}
            <ChevronRight aria-hidden className="hidden h-4 w-4 flex-none text-white/50 sm:block transition group-hover:translate-x-0.5 group-hover:text-white" />
        </Link>
    );
}
