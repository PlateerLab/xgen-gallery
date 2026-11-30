import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { localeHref } from "@/lib/locale-path";

/**
 * 메인 히어로 1번 슬라이드(XGEN) 키 비주얼 아래 인증 마크 띠 — GS 1등급 · AI-MASTER.
 * 두 마크 모두 남색 계열 원본이라 검정 바탕에서는 묻힌다. 색을 바꾸지 않고(인증 마크 원형 유지)
 * 작은 흰 판 위에 올려 어두운 히어로에서도 읽히게 한다. 띠 전체가 인증 상세로 가는 링크다.
 * 바깥 테두리는 두지 않고 반투명 바탕만으로 띠를 구분한다(hover 때 바탕만 조금 진해짐).
 */
export function HeroCertMarks({ locale }: { locale: Locale }) {
    const ko = locale === "ko";
    const items = [
        {
            key: "gs",
            src: "/gs-seal.png",
            w: 394,
            h: 264,
            alt: ko ? "XGEN GS 인증 1등급 마크" : "XGEN GS certification Grade 1 mark",
            title: ko ? "GS 인증 1등급" : "GS Grade 1",
            sub: ko ? "소프트웨어 품질인증" : "Software quality certification",
        },
        {
            key: "am",
            src: "/cert/ai-master-mark.png",
            w: 113,
            h: 118,
            alt: ko ? "XGEN AI-MASTER 인증 마크" : "XGEN AI-MASTER certification mark",
            title: "AI-MASTER",
            sub: ko ? "AI 신뢰성 인증" : "AI reliability certification",
        },
    ];

    return (
        <Link
            href={localeHref(locale, "/product/xgen/security#certification")}
            className="group relative z-10 mx-auto mt-4 flex w-fit max-w-full items-center gap-3 rounded-2xl bg-[#0b1224]/60 py-2 pl-2 pr-3 sm:gap-6 sm:py-2.5 sm:pl-2.5 sm:pr-4 backdrop-blur-md transition hover:bg-[#0b1224]/75 sm:mt-6"
            aria-label={ko ? "XGEN 인증 내용 보기: GS 인증 1등급, AI-MASTER" : "View XGEN certifications: GS Grade 1, AI-MASTER"}
        >
            {items.map((it, i) => (
                <span key={it.key} className={`flex min-w-0 items-center gap-2 sm:gap-3 ${i > 0 ? "border-l border-white/15 pl-3 sm:pl-6" : ""}`}>
                    <span className="flex h-10 flex-none items-center justify-center rounded-lg bg-white px-1 sm:h-12 sm:px-1.5">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={it.src} alt={it.alt} width={it.w} height={it.h} className="h-7 w-auto sm:h-9" />
                    </span>
                    <span className="min-w-0 leading-tight">
                        <span className="block whitespace-nowrap text-[13px] font-semibold text-white sm:text-[14px]">{it.title}</span>
                        <span className="mt-0.5 hidden text-[12.5px] text-white/60 sm:block">{it.sub}</span>
                    </span>
                </span>
            ))}
            <ChevronRight aria-hidden className="hidden h-4 w-4 flex-none text-white/50 sm:block transition group-hover:translate-x-0.5 group-hover:text-white" />
        </Link>
    );
}
