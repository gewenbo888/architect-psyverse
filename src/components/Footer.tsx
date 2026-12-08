"use client";

import { useA } from "@/lib/providers";

const ECOSYSTEM_LINKS = [
  { href: "https://aha.psyverse.fun", en: "Aha", zh: "啊哈" },
  { href: "https://chainmind.psyverse.fun", en: "ChainMind", zh: "链脑" },
  { href: "https://convergence.psyverse.fun", en: "Convergence", zh: "趋同图谱" },
  { href: "https://ideaspace.psyverse.fun", en: "IdeaSpace", zh: "概念空间" },
  { href: "https://ledger.psyverse.fun", en: "Ledger", zh: "生命账簿" },
  { href: "https://bluefruit.psyverse.fun", en: "BlueFruit", zh: "蓝果短剧" },
  { href: "https://ai-for-money.psyverse.fun", en: "AI for Money", zh: "AI for Money" },
  { href: "https://psyverse.fun/atlas", en: "Atlas", zh: "生态图谱" },
  { href: "https://psyverse.fun/pay", en: "Reality Sovereignty", zh: "《现实主权》" },
  { href: "https://psyverse.fun/payment", en: "Settlement", zh: "官方收款" },
];

export function Footer() {
  const { tr, lang } = useA();
  return (
    <footer className="hairline mt-32">
      <div className="container-a flex flex-col gap-6 py-12">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-baseline">
          <div>
            <div className="font-display text-xl tracking-tight">{tr("brand")}</div>
            <div className="mt-1 max-w-md text-sm italic text-bone">{tr("footerLine")}</div>
          </div>
          <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-bone">
            {tr("footerPart")}{" "}
            <a href="https://psyverse.fun" className="quiet-link">{tr("footerPsyverse")}</a>
          </div>
        </div>
        <nav
          aria-label="Psyverse ecosystem"
          className="hairline flex flex-wrap items-center gap-x-5 gap-y-2 pt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-bone"
        >
          {ECOSYSTEM_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="quiet-link"
            >
              {lang === "zh" ? item.zh : item.en}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
