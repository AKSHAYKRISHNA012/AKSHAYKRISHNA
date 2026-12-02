import { ArrowRight } from 'lucide-react';

export default function ChapterBridge({ nextId, nextLabel, nextTitle }) {
  return (
    <div className="mt-14 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <span className="font-mono text-[11px] text-slate-500">
        Tip: Press <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-slate-300">J</kbd> /{' '}
        <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-slate-300">K</kbd> to step
        through chapters
      </span>
      <a
        href={`#${nextId}`}
        className="group inline-flex items-center gap-2 self-start sm:self-auto px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-cyan-500/15 border border-white/10 hover:border-cyan-400/40 text-xs sm:text-sm font-medium text-slate-200 hover:text-cyan-200 transition-all"
      >
        <span className="font-mono text-cyan-400">{nextLabel}</span>
        <span>{nextTitle}</span>
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-cyan-400" />
      </a>
    </div>
  );
}
