import { ExternalLink } from 'lucide-react';
import type { Lang } from '../i18n/config';
import type { DocumentLayoutMode } from './docxExporter';
import type { GeneratedDocument } from './types';

export function DraftPreviewBody({
  document,
  lang,
  layoutMode
}: {
  document: GeneratedDocument;
  lang: Lang;
  layoutMode: DocumentLayoutMode;
}) {
  return (
    <>
      <div className="border-b-2 border-slate-800 pb-3 text-center">
        <h3 className="text-base sm:text-lg font-bold text-slate-950">{document.title}</h3>
        {document.subtitle && (
          <p className="text-xs text-slate-600 mt-0.5">{document.subtitle}</p>
        )}
      </div>
      {document.sections.map((section) => (
        <div key={section.heading} className="space-y-1">
          <h4 className="font-bold text-slate-900">{section.heading}</h4>
          {section.paragraphs.map((paragraph, index) => (
            <p
              key={`${section.heading}-${index}`}
              className={`whitespace-pre-line text-slate-800 print-para ${layoutMode === 'standard' ? '' : 'text-justify'}`}
            >
              {paragraph}
            </p>
          ))}
        </div>
      ))}
      {(document.statutoryBasis || document.officialUrl) && (
        <div className="border-t border-slate-300 pt-3 text-[11px] text-slate-600 flex flex-wrap justify-between gap-2">
          {document.statutoryBasis && <span>{document.statutoryBasis}</span>}
          {document.officialUrl && (
            <a
              href={document.officialUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-blue-700 hover:underline font-medium"
            >
              {lang === 'kn' ? 'ಅಧಿಕೃತ ಪೋರ್ಟಲ್' : 'Official Portal'} <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>
      )}
    </>
  );
}
