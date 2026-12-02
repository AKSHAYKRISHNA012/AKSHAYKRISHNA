import { CHAPTERS } from '../data/portfolioData';

export default function ChapterRail({ activeSection }) {
  return (
    <aside
      aria-label="Story Chapters"
      className="no-print hidden xl:flex fixed left-6 top-1/2 -translate-y-1/2 z-30 flex-col gap-3"
    >
      {CHAPTERS.map((chapter) => {
        const isActive =
          activeSection === chapter.id ||
          (chapter.id === 'origin' && activeSection === 'leadership');

        return (
          <a
            key={chapter.id}
            href={`#${chapter.id}`}
            className="group flex items-center gap-3 py-1"
          >
            <span
              className={`h-px transition-all duration-300 ${
                isActive
                  ? 'w-7 bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.8)]'
                  : 'w-3 bg-slate-700 group-hover:w-5 group-hover:bg-slate-400'
              }`}
            />
            <span
              className={`font-mono text-[11px] tracking-wider uppercase transition-all duration-200 ${
                isActive
                  ? 'text-cyan-300 opacity-100 font-semibold'
                  : 'text-slate-500 opacity-0 group-hover:opacity-100'
              }`}
            >
              {chapter.code} · {chapter.title}
            </span>
          </a>
        );
      })}
    </aside>
  );
}
