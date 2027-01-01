"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useA } from "@/lib/providers";

export default function Home() {
  const { tr, lang } = useA();
  const heroCanvas = useRef<HTMLCanvasElement>(null);

  // Decorative: a slowly rotating heptagon (7 axes) lattice
  useEffect(() => {
    const c = heroCanvas.current;
    if (!c) return;
    const ctx = c.getContext("2d")!;
    let raf = 0;
    let t = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = c.getBoundingClientRect();
      c.width = r.width * dpr;
      c.height = r.height * dpr;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      const r = c.getBoundingClientRect();
      ctx.clearRect(0, 0, r.width, r.height);
      t += 0.002;
      const cx = r.width * 0.7;
      const cy = r.height * 0.5;
      const maxR = Math.min(r.width, r.height) * 0.32;

      // 5 concentric heptagons
      for (let g = 1; g <= 5; g++) {
        const rad = (maxR * g) / 5;
        ctx.strokeStyle = `rgba(201, 146, 109, ${0.05 + g * 0.02})`;
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        for (let i = 0; i <= 7; i++) {
          const a = (i / 7) * Math.PI * 2 + t;
          const x = cx + Math.cos(a) * rad;
          const y = cy + Math.sin(a) * rad;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      // Spokes
      ctx.strokeStyle = "rgba(201, 146, 109, 0.15)";
      ctx.lineWidth = 0.7;
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * Math.PI * 2 + t;
        const x = cx + Math.cos(a) * maxR;
        const y = cy + Math.sin(a) * maxR;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(x, y);
        ctx.stroke();
        // dot at end
        ctx.fillStyle = "rgba(201, 146, 109, 0.5)";
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <main>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <canvas ref={heroCanvas} className="absolute inset-0 h-full w-full" aria-hidden="true" />
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(ellipse 50% 50% at 30% 50%, rgba(14,15,18,0) 0%, rgba(14,15,18,0.7) 70%, rgba(14,15,18,1) 100%)" }}
          aria-hidden="true"
        />
        <div className="container-a relative py-24 md:py-40">
          <div className="max-w-4xl animate-slow-in">
            <div className="eyebrow mb-6">{tr("heroEyebrow")}</div>
            <h1 className="display-1 mb-8">{tr("heroTitle")}</h1>
            <p className="lede max-w-3xl">{tr("heroSubtitle")}</p>
            <div className="mt-12 flex flex-wrap gap-3">
              <Link href="/model" className="btn-primary">{tr("heroCta")} →</Link>
              <a href="#premise" className="btn-ghost">{tr("heroSecondary")}</a>
            </div>
          </div>
        </div>
      </section>

      {/* PREMISES */}
      <section id="premise" className="border-t border-smoke/40 py-24 md:py-32">
        <div className="container-a">
          <div className="eyebrow mb-3">{tr("premiseEyebrow")}</div>
          <div className="grid gap-x-10 gap-y-16 md:grid-cols-3">
            <Premise n="I" titleK="premise1Title" bodyK="premise1Body" />
            <Premise n="II" titleK="premise2Title" bodyK="premise2Body" />
            <Premise n="III" titleK="premise3Title" bodyK="premise3Body" />
          </div>
        </div>
      </section>

      {/* MODULE INDEX */}
      <section className="border-t border-smoke/40 py-24 md:py-32">
        <div className="container-a">
          <div className="eyebrow mb-3">{tr("modIndexEyebrow")}</div>
          <h2 className="display-2 mb-12 max-w-3xl">{tr("modIndexTitle")}</h2>

          <div className="grid gap-px bg-smoke/40 md:grid-cols-2">
            <Mod href="/model" n="I" titleK="cardModelTitle" descK="cardModelDesc" />
            <Mod href="/library" n="II" titleK="cardLibraryTitle" descK="cardLibraryDesc" />
            <Mod href="/levers" n="III" titleK="cardLeversTitle" descK="cardLeversDesc" />
            <Mod href="/collapse" n="IV" titleK="cardCollapseTitle" descK="cardCollapseDesc" rust />
            <Mod href="/simulator" n="V" titleK="cardSimulatorTitle" descK="cardSimulatorDesc" span />
          </div>
        </div>
      </section>

      {/* SOVEREIGN INFRASTRUCTURE FUNNEL */}
      <section id="psyverse-sovereign-funnel" className="border-t border-smoke/40 py-20 md:py-28">
        <div className="container-a">
          <div className="eyebrow mb-3">
            {lang === "zh" ? "现实主权基础设施 · 零中介抽成" : "SOVEREIGN INFRASTRUCTURE · 0% PLATFORM FEE"}
          </div>
          <h2 className="display-2 mb-4 max-w-3xl">
            {lang === "zh"
              ? "别再让 12% 平台抽成每月吞掉 $400+ 现金流"
              : "Stop Losing $400+/mo on 12% Platform Fees"}
          </h2>
          <p className="prose-body mb-10 max-w-3xl">
            {lang === "zh"
              ? "散买各类 SaaS 与 AI API 每月烧掉 $2,632 和每周 20+ 小时，但是闭源套壳平台依然锁死你的利润率。耗时 30 天实测 130 款在线工具后，第 1 步是先用 $9 核心 5 件套 Starter Pack（单买 $95 立省 $86）验证工作流，再一键解锁 128 套自托管 Node/CLI 源码包（$59 对比 $2,632 省 $2,573）与《现实主权》数字 OS（¥99 / $29）。"
              : "Renting fragmented SaaS & AI APIs drains $2,632 and 20+ hours every week, however closed wrappers lock you out of your own margins. After 30 days auditing 130 live tools, step 1 is starting with our $9 Top-5 Starter Pack ($95 value — save $86) or bundling all 128 self-hosted Node/CLI kits ($59 vs $2,632 — save $2,573) plus the Reality Sovereignty Digital OS ($29)."}
          </p>
          <div className="grid gap-px bg-smoke/40 md:grid-cols-2">
            <a
              href="https://sovereign-ai.psyverse.fun/?src=architect-psyverse&tier=starter#bundle-checkout"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-ink p-8 transition-colors hover:bg-ink2 md:p-10"
            >
              <div className="font-mono text-xs tracking-[0.2em] text-terracotta">
                {lang === "zh" ? "低门槛入门 · $9 对比 $95（省 $86）" : "STARTER PACK · $9 VS $95 (SAVE $86)"}
              </div>
              <h3 className="display-3 mt-3 transition-colors group-hover:text-terracotta">
                {lang === "zh" ? "Sovereign AI 核心 5 件套 ($9) →" : "$9 Top-5 Starter Pack (ZIP) →"}
              </h3>
              <p className="prose-body mt-3">
                {lang === "zh"
                  ? "含 CacheMint + TokenMargin + PayRail + ShipGuard + SkillGuard，5 链 USDC/USDT、PayPal 与微信 ¥65 秒发。"
                  : "CacheMint + TokenMargin + PayRail + ShipGuard + SkillGuard MIT source ZIP with instant 5-chain USDC/USDT or PayPal checkout."}
              </p>
            </a>
            <a
              href="https://psyverse.fun/pay?src=architect-psyverse&sku=sovereign-ai#arsenal"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-ink p-8 transition-colors hover:bg-ink2 md:p-10"
            >
              <div className="font-mono text-xs tracking-[0.2em] text-rust">
                {lang === "zh" ? "全栈源码合辑 · $59 对比 $2,632（省 $2,573）" : "FULL BUNDLE · $59 VS $2,632 (SAVE $2,573)"}
              </div>
              <h3 className="display-3 mt-3 transition-colors group-hover:text-rust">
                {lang === "zh" ? "Sovereign AI All-128-Kit（130 工具）→" : "Sovereign AI All-128-Kit Bundle (130 Tools) →"}
              </h3>
              <p className="prose-body mt-3">
                {lang === "zh"
                  ? "130 款在线 Base USDC x402 API & MCP 端点 + 128 套 MIT 自托管源码包 + 《现实主权》数字 OS（¥99/$29）。"
                  : "130 live Base USDC x402 APIs & MCP endpoints plus 128 MIT self-hosted kits with 5-chain USDC/USDT verification."}
              </p>
            </a>
          </div>
          <div className="mt-6 flex flex-wrap gap-6 font-mono text-[11px] uppercase tracking-[0.16em] text-bone">
            <a href="https://psyverse.fun/pay?src=architect-psyverse&sku=master" target="_blank" rel="noopener noreferrer" className="quiet-link">
              {lang === "zh" ? "《现实主权》数字 OS ($29) ↗" : "Reality Sovereignty ($29) ↗"}
            </a>
            <a href="https://sovereign-ai.psyverse.fun/sample?src=architect-psyverse" target="_blank" rel="noopener noreferrer" className="quiet-link">
              {lang === "zh" ? "免费试用包 ↗" : "Free Sample Kit ↗"}
            </a>
            <a href="https://sovereign-ai.psyverse.fun/?src=architect-psyverse" target="_blank" rel="noopener noreferrer" className="quiet-link">
              {lang === "zh" ? "Sovereign AI Hub 工具总站 ↗" : "Sovereign AI Hub ↗"}
            </a>
            <a href="https://ai-for-money.psyverse.fun/?src=architect-psyverse" target="_blank" rel="noopener noreferrer" className="quiet-link">
              {lang === "zh" ? "AI 搞钱实战配方库 ↗" : "AI for Money Playbooks ↗"}
            </a>
            <a href="https://bluefruit.psyverse.fun/?src=architect-psyverse" target="_blank" rel="noopener noreferrer" className="quiet-link">
              {lang === "zh" ? "蓝果短剧 · 12 节点 GPU ↗" : "BlueFruit Studio ↗"}
            </a>
            <a href="https://psyverse.fun/payment?src=architect-psyverse" target="_blank" rel="noopener noreferrer" className="quiet-link">
              {lang === "zh" ? "微信 · 支付宝 · USDC · PayPal ↗" : "WeChat · Alipay · USDC · PayPal ↗"}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

function Premise({ n, titleK, bodyK }: { n: string; titleK: any; bodyK: any }) {
  const { tr } = useA();
  return (
    <div>
      <div className="font-mono text-sm tracking-[0.2em] text-terracotta">{n}</div>
      <h3 className="display-3 mt-4 mb-5">{tr(titleK)}</h3>
      <p className="prose-body">{tr(bodyK)}</p>
    </div>
  );
}

function Mod({
  href, n, titleK, descK, rust, span,
}: {
  href: string; n: string; titleK: any; descK: any; rust?: boolean; span?: boolean;
}) {
  const { tr } = useA();
  const color = rust ? "text-rust" : "text-terracotta";
  const hover = rust ? "group-hover:text-rust" : "group-hover:text-terracotta";
  return (
    <Link
      href={href}
      className={`group bg-ink p-10 transition-colors hover:bg-ink2 md:p-12 ${span ? "md:col-span-2" : ""}`}
    >
      <div className="flex items-baseline justify-between">
        <span className={`font-mono text-xs tracking-[0.2em] ${color}`}>{n}</span>
        <span className="font-mono text-xs tracking-[0.18em] text-bone transition-colors group-hover:text-paper">→</span>
      </div>
      <h3 className={`display-2 mt-4 transition-colors ${hover}`}>{tr(titleK)}</h3>
      <p className="prose-body mt-4 max-w-md">{tr(descK)}</p>
    </Link>
  );
}
