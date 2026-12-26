import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const source = (file: string) =>
  fs.readFileSync(path.join(process.cwd(), file), 'utf8');

describe('strict Pro export boundaries', () => {
  it('gates wizard PDF, DOCX and full-draft copy before invoking export or clipboard APIs', () => {
    const wizard = source('src/wizards/WizardsHub.tsx');
    expect(wizard).toMatch(
      /function handlePdfDownload\(\)\s*\{\s*if \(!hasProPass\) \{\s*requestProPassView\(\);\s*return;\s*\}\s*window\.print\(\);/
    );
    expect(wizard).toMatch(
      /async function handleDocxDownload\(\)\s*\{\s*if \(!hasProPass\) \{\s*requestProPassView\(\);\s*return;\s*\}\s*setExporting\(true\)/
    );
    expect(wizard).toMatch(
      /async function handleCopyDraft\(\)\s*\{\s*if \(!hasProPass\) \{\s*requestProPassView\(\);\s*return;\s*\}/
    );
    expect(wizard).toContain('<DraftPreviewBody document={previewDocument}');
    expect(wizard).toContain('{hasProPass && <div className="hidden print:block');
  });

  it('gates Notice, Contract, BSA Binder and Vault Summary report exports', () => {
    const notice = source('src/phase2/NoticeXrayTool.tsx');
    const contract = source('src/phase2/ContractRedFlagTool.tsx');
    const binder = source('src/components/CourtEvidenceBinderPanel.tsx');
    const vault = source('src/vault/VaultView.tsx');

    expect(notice).toContain('hasProPass ? window.print() : requestProPassView()');
    expect(notice).toContain('hasProPass ? void handleCopyReport() : requestProPassView()');
    expect(contract).toContain('hasProPass ? window.print() : requestProPassView()');
    expect(contract).toContain('hasProPass ? void handleCopyReport() : requestProPassView()');
    expect(binder).toMatch(/async function handleDownloadPdf\(\)\s*\{\s*if \(!hasProPass\) \{\s*requestProPassView\(\);\s*return;/);
    expect(binder).toMatch(/function handlePrintPdf\(\)\s*\{\s*if \(!hasProPass\) \{\s*requestProPassView\(\);\s*return;/);
    expect(vault).toMatch(/if \(!hasProPass\) \{\s*requestProPassView\(\);\s*return;\s*\}\s*triggerFolderPrint/);
  });
});
