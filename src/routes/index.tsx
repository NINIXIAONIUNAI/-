import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Index,
});

function Icon({ name, className = "" }: { name: string; className?: string }) {
  return (
    <span
      className={`material-symbols-outlined ${className}`}
      style={{ fontFamily: "'Material Symbols Outlined', sans-serif" }}
    >
      {name}
    </span>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-surface font-body text-ink antialiased">
      {/* Nav */}
      <header className="sticky top-0 z-50 w-full border-b border-hairline/70 bg-surface/80 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-8 py-4">
          <a href="/" className="flex items-center gap-2 font-headline text-lg font-extrabold tracking-tight text-ink">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand text-white">
              <Icon name="verified" className="text-[18px]" />
            </span>
            原采智擎 <span className="text-ink-mute font-semibold">· AI标书自评</span>
          </a>
          <div className="hidden items-center gap-8 md:flex">
            {[
              ["首页", "#"],
              ["AI智能初评", "#capabilities"],
              ["AI评分分析", "#process"],
              ["历史记录", "#"],
              ["使用说明", "#"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="font-headline text-sm font-semibold text-ink-soft transition-colors hover:text-brand"
              >
                {label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <a
              href="#hero"
              className="hidden rounded-lg px-4 py-2 text-sm font-semibold text-ink-soft transition-colors hover:text-brand md:inline-flex"
            >
              立即体验
            </a>
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-bold text-white shadow-sm shadow-brand/20 transition-all hover:-translate-y-0.5 hover:bg-brand/90"
            >
              <Icon name="add_card" className="text-[16px]" />
              积分充值
            </a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section id="hero" className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-24 right-[-6rem] h-[520px] w-[520px] rounded-full bg-brand/15 blur-[120px]" />
          <div className="absolute bottom-[-8rem] left-[-4rem] h-[360px] w-[360px] rounded-full bg-[#7ea8ff]/25 blur-[100px]" />
        </div>
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-16 px-8 py-20 md:flex-row md:py-28">
          {/* Left */}
          <div className="flex-1 space-y-8">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-soft px-3 py-1 text-xs font-bold text-brand">
              <Icon name="auto_awesome" className="text-[14px]" />
              新一代 AI 深度学习驱动
            </span>
            <h1 className="font-headline text-5xl font-extrabold leading-[1.08] tracking-tight text-ink md:text-6xl">
              AI驱动的投标文件
              <br />
              <span className="text-brand">智能评审自查</span>
            </h1>
            <div className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-surface-low px-4 py-2">
              <span className="text-lg">🏅</span>
              <span className="text-sm font-semibold text-ink-soft">
                中国原子能 官方认证 · 权威AI评审引擎
              </span>
            </div>
            <p className="max-w-xl text-lg leading-relaxed text-ink-soft">
              基于招标文件要求，AI模拟专家评审逻辑，全面分析投标文件，提前识别潜在风险与失分项，提供专业优化建议。<br />
              帮助企业<span className="font-bold text-brand">提升标书质量，助力得高分！</span>让每一次投标，都更有把握！
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#pricing"
                className="inline-flex items-center gap-2 rounded-xl bg-brand px-8 py-4 text-base font-bold text-white shadow-lg shadow-brand/25 transition-all hover:-translate-y-1 hover:bg-brand/90"
              >
                立即使用
                <Icon name="arrow_forward" className="text-[18px]" />
              </a>
              <a
                href="#capabilities"
                className="inline-flex items-center gap-2 rounded-xl px-6 py-4 text-base font-semibold text-ink transition-colors hover:bg-surface-low"
              >
                <Icon name="play_circle" className="text-[20px]" />
                观看演示
              </a>
            </div>
            <div className="flex items-center gap-2 pt-2 text-xs text-ink-mute">
              <Icon name="lock" className="text-[14px]" />
              <span>投标文件<span className="font-bold text-ink">全程加密处理</span>，不外传、不留存，保障企业<span className="font-bold text-ink">数据安全</span>。</span>
            </div>
          </div>

          {/* Right — Analysis Dashboard */}
          <div className="relative flex-1">
            <div className="absolute -inset-4 rounded-3xl bg-brand/10 blur-2xl transition-all duration-700" />
            <div className="relative rounded-[2rem] border border-white/40 bg-white/95 p-8 shadow-2xl backdrop-blur-[20px]">
              <div className="mb-8 flex items-center justify-between">
                <div className="flex gap-2">
                  <span className="h-3 w-3 rounded-full bg-red-400" />
                  <span className="h-3 w-3 rounded-full bg-amber-400" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400" />
                </div>
                <span className="rounded-full bg-brand/5 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-brand">
                  Analysis Dashboard
                </span>
              </div>

              <div className="mb-8 grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-slate-50 bg-white p-4 shadow-sm">
                  <div className="mb-1 text-[10px] font-bold uppercase tracking-tighter text-slate-400">
                    Overall Score
                  </div>
                  <div className="flex items-end gap-1">
                    <span className="font-headline text-3xl font-black text-brand">98.5</span>
                    <span className="mb-1 text-xs font-bold text-emerald-500">↑ 12%</span>
                  </div>
                  <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full w-[98%] rounded-full bg-brand" />
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-50 bg-white p-4 shadow-sm">
                  <div className="mb-1 text-[10px] font-bold uppercase tracking-tighter text-slate-400">
                    Confidence
                  </div>
                  <div className="flex items-end gap-1">
                    <span className="font-headline text-3xl font-black text-brand">A+</span>
                    <span className="mb-1 ml-1 text-[10px] text-slate-400">High Accuracy</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4 rounded-xl bg-white/50 p-3">
                  <div className="grid h-10 w-10 place-items-center rounded-lg bg-emerald-50 text-emerald-600">
                    <Icon name="verified" className="text-[20px]" />
                  </div>
                  <div className="flex-1">
                    <div className="mb-2 h-2 w-24 rounded-full bg-slate-200" />
                    <div className="h-1.5 w-full rounded-full bg-slate-100" />
                  </div>
                </div>
                <div className="flex items-center gap-4 rounded-xl bg-white/50 p-3">
                  <div className="grid h-10 w-10 place-items-center rounded-lg bg-blue-50 text-blue-600">
                    <Icon name="speed" className="text-[20px]" />
                  </div>
                  <div className="flex-1">
                    <div className="mb-2 h-2 w-32 rounded-full bg-slate-200" />
                    <div className="h-1.5 w-2/3 rounded-full bg-slate-100" />
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -right-8 top-1/4 hidden animate-bounce rounded-2xl border border-white/40 bg-white/95 p-4 shadow-xl backdrop-blur-[20px] md:flex">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-amber-100 text-amber-600">
                  <Icon name="bolt" className="text-[18px]" />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-slate-400">Processing Time</div>
                  <div className="font-headline text-sm font-black text-ink">0.8s</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section id="capabilities" className="bg-surface-low px-8 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 max-w-2xl">
            <h2 className="font-headline text-4xl font-extrabold tracking-tight text-ink">
              核心智能评估能力
            </h2>
            <p className="mt-4 text-base text-ink-soft">
              AI自动解析招标文件与投标文件，关联评审标准，完成初审分析、智能评分及问题反馈，帮助企业提前识别风险项，提升投标文件质量。
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {[
              {
                icon: "fact_check",
                title: "智能初评",
                desc: "基于招标文件要求，智能解析投标文件内容，模拟评审前检查流程，全面分析文件完整性、符合性及响应情况，自动发现资料缺失、响应偏差等问题，帮助企业提前完善投标文件，提升文件规范性与响应质量。",
                tags: ["完整性检查", "符合性分析", "响应偏差识别", "问题精准定位"],
              },
              {
                icon: "scoreboard",
                title: "智能评分",
                desc: "基于评审规则与评分标准，模拟专家评审逻辑，对投标文件进行多维度分析，识别优势得分项与潜在失分点，预测评分表现，并提供针对性的优化方向，帮助企业挖掘得分空间，提升投标竞争力。",
                tags: ["评分规则匹配", "得分情况分析", "失分项识别", "优化建议生成"],
              },
            ].map((c) => (
              <div
                key={c.title}
                className="group rounded-3xl border border-white bg-surface p-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="mb-6 grid h-12 w-12 place-items-center rounded-2xl bg-brand/5 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                  <Icon name={c.icon} className="text-[26px]" />
                </div>
                <h3 className="mb-3 font-headline text-xl font-bold text-ink">{c.title}</h3>
                <p className="text-sm leading-relaxed text-ink-soft mb-6">{c.desc}</p>
                {c.tags && (
                  <div className="flex flex-wrap gap-2">
                    {c.tags.map((tag) => (
                      <span key={tag} className="inline-block px-3 py-1 text-xs font-semibold text-brand bg-brand-soft rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="px-8 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <h2 className="font-headline text-4xl font-extrabold tracking-tight text-ink">
              简单几步，完成投标文件智能评估
            </h2>
            <p className="mt-4 text-base text-ink-soft">
              四步完成投标文件智能分析，快速获取评审/评分结果与优化建议。
            </p>
          </div>

          <div className="relative grid gap-6 md:grid-cols-4">
            <div className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-brand/30 to-transparent md:block" />
            {[
              {
                step: "01",
                title: "上传文件",
                icon: "upload_file",
                lines: ["上传招标文件", "上传投标文件"],
              },
              {
                step: "02",
                title: "AI智能解析",
                icon: "psychology",
                lines: ["解析招标要求", "分析响应情况", "模拟评审逻辑"],
              },
              {
                step: "03",
                title: "查看评估结果",
                icon: "insights",
                lines: ["查看风险项", "查看AI分析结果", "查看失分点"],
              },
              {
                step: "04",
                title: "优化标书",
                icon: "auto_fix_high",
                lines: ["给出优化建议", "提升投标质量"],
              },
            ].map((s) => (
              <div
                key={s.step}
                className="relative rounded-3xl border border-hairline bg-surface p-6"
              >
                <div className="relative mb-5 flex items-center justify-between">
                  <span className="grid h-16 w-16 place-items-center rounded-2xl bg-brand text-white shadow-lg shadow-brand/25">
                    <Icon name={s.icon} className="text-[28px]" />
                  </span>
                  <span className="font-headline text-4xl font-extrabold text-brand/15">
                    {s.step}
                  </span>
                </div>
                <h3 className="mb-3 font-headline text-lg font-bold text-ink">{s.title}</h3>
                <ul className="space-y-1.5 text-sm text-ink-soft">
                  {s.lines.map((l) => (
                    <li key={l} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                      {l}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Value */}
      <section className="bg-surface-low px-8 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 max-w-2xl">
            <h2 className="font-headline text-4xl font-extrabold tracking-tight text-ink">
              为什么选择我们？
            </h2>
            <p className="mt-4 text-base text-ink-soft whitespace-nowrap">
              基于专业评审规则与AI能力，提前发现投标风险，帮助企业提升投标文件质量，把握每一次得分机会！
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: "gavel",
                title: "专业评审逻辑",
                desc: "基于招标文件要求与评审规则，分析投标文件符合性，帮助企业提前发现潜在问题。",
              },
              {
                icon: "military_tech",
                title: "提升投标质量",
                desc: "识别文件缺失、响应不足等失分风险，提供优化方向，让投标文件更符合评分要求。",
              },
              {
                icon: "shield_lock",
                title: "企业数据安全",
                desc: "采用安全加密机制处理投标文件，保障企业核心资料数据安全。",
              },
            ].map((c) => (
              <div
                key={c.title}
                className="rounded-3xl bg-gradient-to-br from-white to-brand-tint p-8 shadow-sm"
              >
                <div className="mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-white text-brand shadow-sm">
                  <Icon name={c.icon} className="text-[28px]" />
                </div>
                <h3 className="mb-3 font-headline text-xl font-bold text-ink">{c.title}</h3>
                <p className="text-sm leading-relaxed text-ink-soft">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="px-8 py-24">
        <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-12 overflow-hidden rounded-[3rem] bg-gradient-to-r from-surface-low to-surface p-12 md:flex-row md:p-20">
          <div className="relative z-10 flex-1 space-y-6">
            <h2 className="font-headline text-4xl font-bold leading-tight text-ink">
              选择适合您的积分充值方案
            </h2>
            <p className="text-lg text-ink-soft">无需长期订阅，按需购买积分，灵活使用 AI核心能力。</p>
            <div className="flex flex-wrap gap-4 pt-2">
              <div className="flex items-center gap-2 text-ink-soft">
                <Icon name="check_circle" className="text-brand text-[18px]" />
                <span>全方位保障投标质量</span>
              </div>
              <div className="flex items-center gap-2 text-ink-soft">
                <Icon name="check_circle" className="text-brand text-[18px]" />
                <span>专家技术支持</span>
              </div>
            </div>
            <a
              href="#"
              className="mt-4 inline-flex items-center rounded-xl bg-ink px-8 py-4 font-bold text-white transition-all hover:bg-ink/90 active:scale-95"
            >
              了解详情
            </a>
          </div>
          <div className="relative z-10 flex-1">
            <div className="rounded-3xl border border-hairline bg-white p-8 shadow-2xl">
              <div className="mb-8 flex items-start justify-between">
                <div>
                  <h4 className="text-lg font-bold text-ink">500 积分+200积分</h4>
                  <div className="mt-2 font-headline text-3xl font-black text-brand">
                    ¥500 <span className="text-sm text-ink-mute">/ 方案</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-red-100 px-2 py-0.5 text-[10px] font-bold text-red-600">
                    超值赠送
                  </span>
                  <span className="rounded-full bg-brand-soft px-3 py-1 text-xs font-bold text-brand">
                    推荐
                  </span>
                </div>
              </div>
              <ul className="mb-8 grid grid-cols-2 gap-x-4 gap-y-4">
                {[
                  "充值500送200积分",
                  "积分永久有效",
                  "详细AI分析报告",
                  "历史记录永久保存",
                  "专业技术支持",
                ].map((b) => (
                  <li key={b} className="flex items-center gap-3 text-sm text-ink-soft">
                    <Icon name="done" className="text-[18px] text-brand" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className="flex w-full items-center justify-center rounded-xl bg-brand py-3 font-bold text-white shadow-lg shadow-brand/20 transition-all hover:bg-brand/90 active:scale-[0.98]"
              >
                立即充值
              </a>
            </div>
          </div>
          <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-brand/10 blur-[120px]" />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-hairline bg-surface px-8 py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2 font-headline text-base font-extrabold text-ink">
              <span className="grid h-7 w-7 place-items-center rounded-md bg-brand text-white">
                <Icon name="verified" className="text-[16px]" />
              </span>
              原采智擎 · AI标书自评
            </div>
            <p className="mt-2 max-w-md text-xs text-ink-mute">
              帮助供应商在投标前完成 AI 智能评估，提升标书竞争力。
            </p>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-2 text-xs text-ink-mute">
            <a href="#" className="hover:text-brand">使用说明</a>
            <a href="#" className="hover:text-brand">服务条款</a>
            <a href="#" className="hover:text-brand">隐私政策</a>
            <a href="#" className="hover:text-brand">联系我们</a>
          </div>
          <div className="text-xs text-ink-mute">© {new Date().getFullYear()} 原采智擎</div>
        </div>
      </footer>
    </div>
  );
}
