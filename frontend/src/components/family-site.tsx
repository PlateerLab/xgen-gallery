"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { useI18n } from "@/components/i18n-provider";

// 푸터 FAMILY SITE 선택 메뉴 — x2bee.com 푸터의 패밀리 사이트와 같은 목록·형태(2026-11).
// x2bee 목록에서 자기 자신(PLATEER AI LABS)을 빼고 X2BEE 를 넣었다.
// XGEN 은 x2bee 쪽도 이 사이트의 /product/xgen 을 가리키므로 같은 탭 내부 이동이다.
// 푸터가 페이지 맨 끝이라 메뉴는 버튼 위로 연다(아래로 열면 문서 끝에서 잘린다).
const SITES: { label: string; href: string; internal?: boolean }[] = [
    { label: "PLATEER", href: "https://www.plateer.com/ko" },
    { label: "X2BEE", href: "https://www.x2bee.com/" },
    { label: "XGEN", href: "/product/xgen", internal: true },
    { label: "GENSER", href: "https://genser.ai/" },
    { label: "GELATTO", href: "https://gelatto.jp/" },
    { label: "GROOBEE", href: "https://groobee.net/" },
    { label: "PLATEER IDT", href: "https://idt.plateer.com/" },
];

export function FamilySite() {
    const { locale } = useI18n();
    const [open, setOpen] = useState(false);
    const rootRef = useRef<HTMLDivElement>(null);

    // 바깥 클릭·Esc 로 닫는다.
    useEffect(() => {
        if (!open) return;
        const onDown = (e: MouseEvent) => {
            if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
        };
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpen(false);
        };
        document.addEventListener("mousedown", onDown);
        document.addEventListener("keydown", onKey);
        return () => {
            document.removeEventListener("mousedown", onDown);
            document.removeEventListener("keydown", onKey);
        };
    }, [open]);

    const prefix = locale === "en" ? "/en" : "";

    return (
        <div ref={rootRef} className="relative w-[210px] max-w-full">
            <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-haspopup="true"
                aria-expanded={open}
                aria-label={locale === "en" ? "Select a family site" : "패밀리 사이트 선택"}
                className="flex h-9 w-full items-center justify-between rounded-full border border-[var(--color-line-strong)] bg-white pl-[18px] pr-4 text-[12px] font-medium tracking-wide text-[var(--color-ink-muted)] transition hover:border-[var(--color-ink-subtle)] hover:text-[var(--color-ink)]"
            >
                <span>FAMILY SITE</span>
                <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`}
                    aria-hidden
                />
            </button>
            {open && (
                <ul className="absolute bottom-[calc(100%+6px)] left-0 z-20 w-full rounded-lg border border-[var(--color-line-strong)] bg-white py-1.5 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.18)]">
                    {SITES.map((s) => (
                        <li key={s.label}>
                            <a
                                href={s.internal ? `${prefix}${s.href}` : s.href}
                                {...(s.internal
                                    ? {}
                                    : { target: "_blank", rel: "noopener" })}
                                onClick={() => setOpen(false)}
                                className="block px-[18px] py-2 text-[12px] font-medium tracking-wide text-[var(--color-ink-muted)] transition hover:bg-[var(--color-surface-hover)] hover:text-[var(--color-ink)]"
                            >
                                {s.label}
                            </a>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
