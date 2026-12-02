import { Check, ExternalLink, Scale, ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Popup from '../Popup';
import LegalDocumentView, { type LegalDocType } from '../legal/LegalDocumentView';
import { ROUTES } from '../../routes/paths';

export interface RegisterLegalModalProps {
  activeTab: LegalDocType | null;
  onTabChange: (tab: LegalDocType) => void;
  onClose: () => void;
  onAgree: () => void;
}

/**
 * In-place legal document dialog opened from the registration agreement checkbox.
 * Allows switching between Terms and Privacy without navigating away or losing form inputs.
 */
export default function RegisterLegalModal({
  activeTab,
  onTabChange,
  onClose,
  onAgree,
}: RegisterLegalModalProps) {
  const { t } = useTranslation('auth');
  const currentTab: LegalDocType = activeTab ?? 'terms';
  const fullPagePath = currentTab === 'terms' ? ROUTES.TERMS : ROUTES.PRIVACY;

  return (
    <Popup
      isOpen={activeTab !== null}
      onClose={onClose}
      size="xl"
      title={
        <div className="flex flex-col gap-0.5">
          <span>{t('registerForm.legalModalTitle')}</span>
          <span className="text-xs font-normal text-slate-500">
            {t('registerForm.legalModalSubtitle')}
          </span>
        </div>
      }
      footer={
        <div className="flex w-full flex-wrap items-center justify-between gap-2.5">
          <a
            href={fullPagePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 transition-colors hover:text-blue-600"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            {t('registerForm.legalOpenFullPage')}
          </a>

          <div className="ml-auto flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              {t('registerForm.legalClose')}
            </button>
            <button
              type="button"
              onClick={onAgree}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
            >
              <Check className="h-4 w-4" aria-hidden="true" />
              {t('registerForm.legalAgreeAndClose')}
            </button>
          </div>
        </div>
      }
    >
      <div className="space-y-4">
        <div
          role="tablist"
          aria-label={t('registerForm.legalModalTitle')}
          className="grid grid-cols-1 gap-2 rounded-xl border border-slate-200 bg-slate-100/80 p-1.5 sm:grid-cols-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={currentTab === 'terms'}
            onClick={() => onTabChange('terms')}
            className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold transition-all ${
              currentTab === 'terms'
                ? 'bg-white text-blue-700 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Scale className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t('registerForm.legalTabTerms')}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={currentTab === 'privacy'}
            onClick={() => onTabChange('privacy')}
            className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold transition-all ${
              currentTab === 'privacy'
                ? 'bg-white text-blue-700 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t('registerForm.legalTabPrivacy')}</span>
          </button>
        </div>

        <LegalDocumentView docType={currentTab} compact />
      </div>
    </Popup>
  );
}
