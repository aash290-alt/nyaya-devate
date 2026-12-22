import {
  queryCitationLockedExplainer,
  BCI_DISCLAIMER_KN,
  BCI_DISCLAIMER_EN
} from '../../src/data/citationRagEngine';

interface WorkerEnv {
  AI_API_KEY?: string;
}

interface PagesFunctionContext {
  request: Request;
  env: WorkerEnv;
}

const CORS_HEADERS: Record<string, string> = {
  'Content-Type': 'application/json; charset=utf-8',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Cache-Control': 'no-store'
};

export async function onRequestOptions(): Promise<Response> {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

export async function onRequestPost(context: PagesFunctionContext): Promise<Response> {
  try {
    const body = (await context.request.json()) as { query?: unknown; lang?: unknown };
    const query = typeof body?.query === 'string' ? body.query.trim() : '';
    const lang = body?.lang === 'en' ? 'en' : 'kn';

    if (!query || query.length > 600) {
      return new Response(
        JSON.stringify({
          ok: false,
          error:
            lang === 'kn'
              ? 'ದಯವಿಟ್ಟು 1 ರಿಂದ 600 ಅಕ್ಷರಗಳೊಳಗಿನ ಕಾನೂನು ಪ್ರಶ್ನೆ ನಮೂದಿಸಿ.'
              : 'Please provide a legal question between 1 and 600 characters.'
        }),
        { status: 400, headers: CORS_HEADERS }
      );
    }

    const rag = queryCitationLockedExplainer(query);

    if (rag.status !== 'answered' || !rag.primary) {
      return new Response(
        JSON.stringify({
          ok: true,
          status: 'out-of-corpus',
          citationLocked: true,
          mode: 'verified-rag-guard',
          message:
            lang === 'kn'
              ? 'ಈ ಪ್ರಶ್ನೆಗೆ ಪರಿಶೀಲಿಸಿದ ಕಾನೂನು ಡೇಟಾಬೇಸ್‌ನಲ್ಲಿ ನೇರ ಸೆಕ್ಷನ್ ಉಲ್ಲೇಖ ಕಂಡುಬಂದಿಲ್ಲ. ಊಹೆಯ ಉತ್ತರ ನೀಡುವುದಿಲ್ಲ.'
              : 'No directly verified statutory citation matched this query. Citation-lock prevents unverified guessing.',
          citations: [],
          disclaimer: lang === 'kn' ? BCI_DISCLAIMER_KN : BCI_DISCLAIMER_EN
        }),
        { status: 200, headers: CORS_HEADERS }
      );
    }

    return new Response(
      JSON.stringify({
        ok: true,
        status: 'answered',
        citationLocked: true,
        mode: context.env?.AI_API_KEY ? 'citation-locked-edge' : 'verified-rag-zero-cost',
        confidence: rag.confidence,
        citation: rag.primary.citation,
        oldLawRef: rag.primary.oldLawRef ?? null,
        title: lang === 'kn' ? rag.primary.titleKn : rag.primary.titleEn,
        summary: lang === 'kn' ? rag.primary.summaryKn : rag.primary.summaryEn,
        keyRule: lang === 'kn' ? rag.primary.keyRuleKn : rag.primary.keyRuleEn,
        steps: lang === 'kn' ? rag.primary.stepsKn : rag.primary.stepsEn,
        relatedCitations: rag.related.map((r) => ({
          id: r.id,
          citation: r.citation,
          title: lang === 'kn' ? r.titleKn : r.titleEn
        })),
        disclaimer: lang === 'kn' ? BCI_DISCLAIMER_KN : BCI_DISCLAIMER_EN
      }),
      { status: 200, headers: CORS_HEADERS }
    );
  } catch {
    return new Response(
      JSON.stringify({
        ok: false,
        error: 'Invalid JSON request payload.'
      }),
      { status: 400, headers: CORS_HEADERS }
    );
  }
}