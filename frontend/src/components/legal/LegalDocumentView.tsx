import { useId } from 'react';
import { CheckCircle2, FileText, Mail, Phone, Scale, ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import NexusRedStamp from './NexusRedStamp';

export type LegalDocType = 'terms' | 'privacy';

interface LegalHighlight {
  title: string;
  description: string;
}

interface LegalSection {
  number: string;
  title: string;
  paragraphs: string[];
  bullets: string[];
}

interface LegalDocumentContent {
  title: string;
  subtitle: string;
  docCode: string;
  version: string;
  effectiveDate: string;
  highlights: LegalHighlight[];
  sections: LegalSection[];
}

export interface LegalDocumentViewProps {
  docType: LegalDocType;
  compact?: boolean;
}

function isLegalDocumentContent(value: unknown): value is LegalDocumentContent {
  if (!value || typeof value !== 'object') return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record.title === 'string' &&
    typeof record.docCode === 'string' &&
    Array.isArray(record.highlights) &&
    Array.isArray(record.sections)
  );
}

/**
 * Shared formal legal document view for Terms of Use & Platform Rules and Privacy Policy.
 */
export default function LegalDocumentView({ docType, compact = false }: LegalDocumentViewProps) {
  const { t } = useTranslation('guest');
  const sectionPrefix = useId().replace(/:/g, '');

  const rawDoc = t(`legalDocs.${docType}`, { returnObjects: true });
  if (!isLegalDocumentContent(rawDoc)) {
    return null;
  }

  const DocIcon = docType === 'terms' ? Scale : ShieldCheck;
  const signatoryName = t('legalDocs.shared.signatoryName');

  const scrollToSection = (index: number) => {
    const el = document.getElementById(`${sectionPrefix}-article-${index}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <article className="space-y-6 text-slate-800">
      {/* Official Document Masthead */}
      <header className="rounded-xl border border-slate-200 bg-gradient-to-br from-slate-900 via-[#15294f] to-[#1c3973] p-5 text-white shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold tracking-wider text-amber-200 uppercase">
            <DocIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {t('legalDocs.shared.officialBadge')}
          </span>
          <span className="rounded-md bg-white/10 px-2.5 py-1 font-mono text-xs font-semibold text-slate-100">
            {rawDoc.docCode}
          </span>
        </div>

        <h1
          className={`mt-3 font-bold tracking-tight text-white ${
            compact ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl'
          }`}
        >
          {rawDoc.title}
        </h1>
        <p className="mt-2 max-w-3xl text-xs leading-relaxed text-slate-200 sm:text-sm">
          {rawDoc.subtitle}
        </p>

        <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-white/15 pt-4 text-xs sm:grid-cols-4">
          <div>
            <dt className="text-[11px] text-slate-300">{t('legalDocs.shared.docCodeLabel')}</dt>
            <dd className="mt-0.5 font-mono font-semibold text-white">{rawDoc.docCode}</dd>
          </div>
          <div>
            <dt className="text-[11px] text-slate-300">{t('legalDocs.shared.versionLabel')}</dt>
            <dd className="mt-0.5 font-semibold text-white">{rawDoc.version}</dd>
          </div>
          <div>
            <dt className="text-[11px] text-slate-300">{t('legalDocs.shared.effectiveLabel')}</dt>
            <dd className="mt-0.5 font-semibold text-white">{rawDoc.effectiveDate}</dd>
          </div>
          <div>
            <dt className="text-[11px] text-slate-300">{t('legalDocs.shared.issuerLabel')}</dt>
            <dd className="mt-0.5 font-semibold text-white">{t('legalDocs.shared.issuerValue')}</dd>
          </div>
        </dl>
      </header>

      {/* Executive Summary / Key Commitments */}
      <section aria-label={t('legalDocs.shared.summaryHeading')}>
        <h2 className="mb-3 flex items-center gap-2 text-xs font-bold tracking-wider text-slate-500 uppercase">
          <FileText className="h-4 w-4 text-blue-600" aria-hidden="true" />
          {t('legalDocs.shared.summaryHeading')}
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {rawDoc.highlights.map((item) => (
            <div
              key={item.title}
              className="rounded-lg border border-blue-100 bg-blue-50/55 p-3.5 transition-colors"
            >
              <div className="flex items-start gap-2">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-blue-600"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-xs font-bold text-slate-900 sm:text-[13px]">{item.title}</h3>
                  <p className="mt-1 text-xs leading-5 text-slate-600">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Navigation Pills */}
      <nav
        aria-label={t('legalDocs.shared.tocLabel')}
        className="rounded-lg border border-slate-200 bg-slate-50 p-3.5"
      >
        <p className="mb-2 text-[11px] font-bold tracking-wider text-slate-500 uppercase">
          {t('legalDocs.shared.tocLabel')}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {rawDoc.sections.map((section, idx) => (
            <button
              key={section.number}
              type="button"
              onClick={() => scrollToSection(idx)}
              className="cursor-pointer rounded-md border border-slate-200 bg-white px-2.5 py-1 text-left text-[11px] font-medium text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
            >
              <span className="font-bold text-blue-700">{section.number}:</span> {section.title}
            </button>
          ))}
        </div>
      </nav>

      {/* Full Legal Articles */}
      <div className="space-y-5">
        {rawDoc.sections.map((section, idx) => (
          <section
            key={section.number}
            id={`${sectionPrefix}-article-${idx}`}
            className="scroll-mt-4 rounded-xl border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.03)] sm:p-5"
          >
            <div className="flex flex-wrap items-baseline gap-2 border-b border-slate-100 pb-2.5">
              <span className="rounded bg-slate-900 px-2 py-0.5 text-[11px] font-bold tracking-wide text-white uppercase">
                {section.number}
              </span>
              <h2 className="text-sm font-bold text-slate-900 sm:text-base">{section.title}</h2>
            </div>

            <div className="mt-3 space-y-2.5 text-xs leading-6 text-slate-700 sm:text-[13px]">
              {section.paragraphs.map((paragraph, pIdx) => (
                <p key={`${section.number}-p-${pIdx}`}>{paragraph}</p>
              ))}
            </div>

            {section.bullets.length > 0 && (
              <ul className="mt-3 space-y-2 border-l-2 border-blue-200 pl-3.5 text-xs leading-5 text-slate-700 sm:text-[13px]">
                {section.bullets.map((bullet, bIdx) => (
                  <li key={`${section.number}-b-${bIdx}`} className="relative">
                    {bullet}
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      {/* Executive Sign-Off & Crimson Official Seal */}
      <footer className="relative overflow-hidden rounded-xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-red-50/30 p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-md space-y-2 text-xs text-slate-600">
            <p className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
              {t('legalDocs.shared.legalSupportLabel')}
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-medium text-slate-800">
              <span className="inline-flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                {t('legalDocs.shared.legalSupportEmail')}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                {t('legalDocs.shared.legalSupportHotline')}
              </span>
            </div>
            <p className="leading-5 text-slate-500">{t('legalDocs.shared.integrityNote')}</p>
          </div>

          <div className="relative flex min-w-[250px] flex-col items-center border-t border-slate-200 pt-4 text-center md:border-t-0 md:pt-0">
            <p className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">
              {t('legalDocs.shared.signatoryOrg')}
            </p>
            <p className="mt-0.5 text-xs font-semibold text-slate-800">
              {t('legalDocs.shared.signatoryTitle')}
            </p>

            {/* Stamp overlapping stylized handwritten signature */}
            <div className="relative mt-2 flex h-32 w-56 items-center justify-center">
              <svg
                viewBox="0 0 220 70"
                className="relative z-10 h-16 w-48 text-[#1c3973]"
                aria-hidden="true"
              >
                <path
                  d="M 24 44 C 28 18, 46 12, 42 42 C 39 58, 22 56, 36 38 C 52 22, 68 48, 76 36 C 84 24, 96 42, 108 32 C 118 24, 128 48, 140 34 C 150 22, 162 42, 178 30 C 184 26, 194 28, 200 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M 32 52 Q 112 46 192 50"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  opacity="0.65"
                />
              </svg>

              <div className="absolute right-0 top-0 z-20">
                <NexusRedStamp
                  ringTopText={t('legalDocs.shared.stampRingTop')}
                  ringBottomText={t('legalDocs.shared.stampRingBottom')}
                  centerStatus={t('legalDocs.shared.stampCenterStatus')}
                  centerYear={t('legalDocs.shared.stampCenterYear')}
                  docCode={rawDoc.docCode}
                />
              </div>
            </div>

            <p className="relative z-30 mt-1 text-sm font-extrabold tracking-wide text-slate-900">
              {signatoryName}
            </p>
            <p className="text-[11px] font-medium text-slate-500">
              {t('legalDocs.shared.effectiveLabel')}: {rawDoc.effectiveDate}
            </p>
          </div>
        </div>
      </footer>
    </article>
  );
}
