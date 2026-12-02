import { ArrowLeft, Scale, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ROUTES } from '../../routes/paths';
import LegalDocumentView, { type LegalDocType } from './LegalDocumentView';

export interface LegalPageShellProps {
  docType: LegalDocType;
}

/**
 * Standalone guest page shell for Terms of Use & Platform Rules and Privacy Policy.
 */
export default function LegalPageShell({ docType }: LegalPageShellProps) {
  const { t } = useTranslation('guest');
  const otherType: LegalDocType = docType === 'terms' ? 'privacy' : 'terms';
  const otherRoute = otherType === 'terms' ? ROUTES.TERMS : ROUTES.PRIVACY;
  const OtherIcon = otherType === 'terms' ? Scale : ShieldCheck;
  const switchLabel =
    otherType === 'terms'
      ? t('legalDocs.shared.switchToTerms')
      : t('legalDocs.shared.switchToPrivacy');

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-8 sm:py-10">
      <div className="mx-auto w-full max-w-4xl space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
            <Link
              to={ROUTES.HOME}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              {t('legalDocs.shared.backToHome')}
            </Link>
            <Link
              to={ROUTES.REGISTER}
              className="inline-flex items-center rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-blue-700 transition-colors hover:bg-blue-100"
            >
              {t('legalDocs.shared.backToRegister')}
            </Link>
          </div>

          <Link
            to={otherRoute}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-700"
          >
            <OtherIcon className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
            {switchLabel}
          </Link>
        </div>

        <LegalDocumentView docType={docType} />
      </div>
    </main>
  );
}
