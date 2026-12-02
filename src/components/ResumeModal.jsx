import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Printer, Download, FileDown } from 'lucide-react';
import {
  PROFILE,
  EDUCATION,
  EXPERIENCES,
  PROJECTS,
  SKILL_CATEGORIES,
  LEADERSHIP_TIMELINE,
  RECOGNITIONS,
  CERTIFICATIONS,
} from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const handleDownloadTxt = () => {
    const lines = [
      `${PROFILE.name.toUpperCase()}`,
      `${PROFILE.location} | ${PROFILE.phone} | ${PROFILE.email}`,
      `GitHub: ${PROFILE.githubUrl} | LinkedIn: ${PROFILE.linkedinUrl}`,
      '',
      'SUMMARY',
      PROFILE.subheadline,
      '',
      'EXPERIENCE',
      ...EXPERIENCES.flatMap((exp) => [
        `${exp.role} — ${exp.company} (${exp.period}) | ${exp.location}`,
        ...exp.bullets.map((b) => `  - ${b}`),
        '',
      ]),
      'EDUCATION',
      `${EDUCATION.degree} — ${EDUCATION.institution}, ${EDUCATION.university} (${EDUCATION.cohort})`,
      '',
      'KEY PROJECTS',
      ...PROJECTS.map(
        (p) => `- ${p.title} (${p.subtitle}): ${p.story} [${p.tech.join(', ')}]`
      ),
      '',
      'TECHNICAL SKILLS',
      ...SKILL_CATEGORIES.map((c) => `- ${c.title}: ${c.skills.join(', ')}`),
      '',
      'CAMPUS LEADERSHIP',
      ...LEADERSHIP_TIMELINE.map((l) => `- ${l.role} (${l.organization}): ${l.summary}`),
      '',
      'CERTIFICATIONS',
      ...CERTIFICATIONS.map((c) => `- ${c.title} — ${c.issuer} (${c.date})`),
      '',
      'RECOGNITIONS',
      ...RECOGNITIONS.map((r) => `- ${r.title}: ${r.detail}`),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Akshay_Krishna_A_Resume.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="resume"
          role="dialog"
          aria-modal="true"
          aria-label="Resume Preview"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="print-only-container w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-slate-950 border border-white/15 shadow-2xl"
          >
            {/* Top Toolbar */}
            <div className="no-print sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 px-6 py-4 bg-slate-900/95 backdrop-blur-md border-b border-white/10">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-cyan-400">
                  ATS-Ready Resume
                </p>
                <p className="font-display font-bold text-white text-base">
                  {PROFILE.name} — Curriculum Vitae
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={PROFILE.resumePdfPath}
                  download={PROFILE.resumePdfFilename}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-cyan-400 hover:bg-cyan-300 text-slate-950 transition-colors cursor-pointer"
                >
                  <FileDown className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </a>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/15 text-white border border-white/10 transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadTxt}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/15 text-white border border-white/10 transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>.TXT</span>
                </button>
                <button
                  type="button"
                  aria-label="Close resume preview"
                  onClick={onClose}
                  className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Resume Sheet Content */}
            <div className="p-6 sm:p-8 space-y-6 text-sm text-slate-200">
              <div className="border-b border-white/10 pb-4">
                <h2 className="font-display text-2xl font-bold text-white print:text-slate-900">
                  {PROFILE.name}
                </h2>
                <p className="text-xs font-mono text-slate-400 print:text-slate-600 mt-1">
                  {PROFILE.location} • {PROFILE.phone} • {PROFILE.email} • {PROFILE.githubHandle} •{' '}
                  {PROFILE.linkedinHandle}
                </p>
                <p className="mt-3 text-slate-300 print:text-slate-700 leading-relaxed">
                  {PROFILE.subheadline}
                </p>
              </div>

              <div>
                <h3 className="font-mono text-xs uppercase tracking-widest text-cyan-400 print:text-slate-900 font-semibold mb-3">
                  Experience &amp; Startup Founding
                </h3>
                <div className="space-y-4">
                  {EXPERIENCES.map((exp) => (
                    <div key={exp.id}>
                      <div className="flex flex-wrap justify-between gap-2 font-semibold text-white print:text-slate-900">
                        <span>
                          {exp.role} — {exp.company}
                        </span>
                        <span className="font-mono text-xs text-slate-400 print:text-slate-600">
                          {exp.period}
                        </span>
                      </div>
                      <ul className="mt-1.5 space-y-1 text-slate-300 print:text-slate-700 list-disc list-inside">
                        {exp.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-mono text-xs uppercase tracking-widest text-cyan-400 print:text-slate-900 font-semibold mb-2">
                  Education
                </h3>
                <p className="font-semibold text-white print:text-slate-900">
                  {EDUCATION.degree} ({EDUCATION.cohort})
                </p>
                <p className="text-slate-300 print:text-slate-700">
                  {EDUCATION.institution} — {EDUCATION.university}
                </p>
              </div>

              <div>
                <h3 className="font-mono text-xs uppercase tracking-widest text-cyan-400 print:text-slate-900 font-semibold mb-2">
                  Selected Projects
                </h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {PROJECTS.map((proj) => (
                    <div
                      key={proj.id}
                      className="rounded-lg bg-white/[0.03] border border-white/10 p-3 print:border-slate-300"
                    >
                      <p className="font-semibold text-white print:text-slate-900">
                        {proj.title}{' '}
                        <span className="font-mono text-[11px] text-amber-400 print:text-slate-600">
                          ({proj.tech.join(', ')})
                        </span>
                      </p>
                      <p className="text-xs text-slate-300 print:text-slate-700 mt-1">
                        {proj.story}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-mono text-xs uppercase tracking-widest text-cyan-400 print:text-slate-900 font-semibold mb-2">
                  Technical Skills
                </h3>
                <div className="space-y-1.5 text-xs">
                  {SKILL_CATEGORIES.map((cat) => (
                    <p key={cat.id} className="text-slate-300 print:text-slate-700">
                      <span className="font-semibold text-white print:text-slate-900">
                        {cat.title}:{' '}
                      </span>
                      {cat.skills.join(', ')}
                    </p>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-mono text-xs uppercase tracking-widest text-cyan-400 print:text-slate-900 font-semibold mb-2">
                  Leadership &amp; Recognitions
                </h3>
                <ul className="space-y-1 text-xs text-slate-300 print:text-slate-700 list-disc list-inside">
                  {LEADERSHIP_TIMELINE.map((l) => (
                    <li key={l.id}>
                      <span className="font-semibold text-white print:text-slate-900">
                        {l.role}:
                      </span>{' '}
                      {l.summary}
                    </li>
                  ))}
                  {RECOGNITIONS.map((r) => (
                    <li key={r.title}>
                      <span className="font-semibold text-white print:text-slate-900">
                        {r.title}:
                      </span>{' '}
                      {r.detail}
                    </li>
                  ))}
                  {CERTIFICATIONS.map((c) => (
                    <li key={c.title}>
                      <span className="font-semibold text-white print:text-slate-900">
                        {c.title}:
                      </span>{' '}
                      {c.issuer} ({c.date})
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
