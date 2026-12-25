import fs from 'node:fs';
import path from 'node:path';

function nyayaPwaServiceWorkerPlugin() {
  return {
    name: 'nyaya-pwa-service-worker',
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist');
      if (!fs.existsSync(distDir)) return;
      const urls = new Set<string>(['/', '/index.html']);
      const walk = (dir: string) => {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
          const full = path.join(dir, entry.name);
          if (entry.isDirectory()) {
            walk(full);
          } else {
            const rel = '/' + path.relative(distDir, full).replace(/\\/g, '/');
            if (rel === '/sw.js' || rel.endsWith('.map')) continue;
            urls.add(rel);
          }
        }
      };
      walk(distDir);
      const cacheName = 'nyaya-devate-offline-' + Date.now();
      const swCode = `const CACHE_NAME = '${cacheName}';
const PRECACHE_URLS = ${JSON.stringify([...urls], null, 2)};

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
          }
          return res;
        })
        .catch(() => caches.match(req).then((c) => c || caches.match('/index.html') || caches.match('/')))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
        }
        return res;
      });
    })
  );
});
`;
      fs.writeFileSync(path.join(distDir, 'sw.js'), swCode, 'utf8');
    }
  };
}
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react(), nyayaPwaServiceWorkerPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          const norm = id.replace(/\\/g, '/');

          if (norm.includes('/node_modules/')) {
            if (norm.includes('/node_modules/lucide-react/')) return 'vendor-icons';
            if (norm.includes('/node_modules/dexie/')) return 'vendor-vault';
            if (/\/node_modules\/(docx|jszip|pako|xml|xmlbuilder|xml-js|@xmldom)\//.test(norm)) {
              return 'vendor-docx';
            }
            if (/\/node_modules\/(react|react-dom|scheduler)\//.test(norm)) {
              return 'vendor-react';
            }
            return;
          }

          if (norm.includes('/src/data/glossaryPacks/')) {
            if (
              /\/(constitutionalPack|latinMaximsPack|criminalPack|evidenceAdrPack|civilCourtPack)\.ts$/.test(
                norm
              )
            ) {
              return 'data-glossary-a';
            }
            if (
              /\/(contractTortsPack|propertyKaPack|familySuccessionPack|consumerRtiCyberLabourPack)\.ts$/.test(
                norm
              )
            ) {
              return 'data-glossary-b';
            }
          }

          if (
            /\/src\/data\/(studentHubData|weeklyLegalGuides|statutoryReader|calculatorsData)\.ts$/.test(
              norm
            )
          ) {
            return 'data-study-guides';
          }

          if (
            /\/src\/data\/(studyPracticeData|citizenSupportData)\.ts$/.test(norm)
          ) {
            return 'data-study-practice';
          }

          if (norm.includes('/src/wizards/')) {
            return 'ui-wizards';
          }

          if (
            norm.includes('/src/vault/') ||
            /\/src\/components\/(StudentHubView|StudyPracticePanels|CitizenSupportPanels)\.tsx$/.test(norm)
          ) {
            return 'ui-study-vault';
          }

          if (
            /\/src\/data\/(bnsTransitions|limitationRules|cyberFraudRules|bsaEvidenceRules|legalAidRules|ni138Rules|kaPropertyRules|blrRentalRules|waExhibitRules)\.ts$/.test(
              norm
            )
          ) {
            return 'data-rules';
          }

          if (
            /\/src\/(utils\/(voiceAssistant|smartLegalSearch)\.ts|components\/VoiceControls\.tsx)$/.test(
              norm
            )
          ) {
            return 'utils-voice';
          }

          if (
            /\/src\/(data\/(legalHealthCheckData|rightsCardsData|karnatakaGrievanceData|postDemiseKitData)\.ts|utils\/rightsCardCanvas\.ts|components\/(LegalHealthCheckPanel|RightsCardStudioPanel|KarnatakaGrievanceRouterPanel|PostDemiseFamilyKitPanel)\.tsx)$/.test(
              norm
            )
          ) {
            return 'ui-citizen-kits';
          }

          if (
            /\/src\/(components\/(WeeklyGuidesView|GlossaryView|CourtroomPhrasebookPanel|LegalHubView)\.tsx|data\/courtroomPhrasebook\.ts)$/.test(
              norm
            )
          ) {
            return 'ui-guides-glossary';
          }

          if (
            norm.includes('/src/tools/') ||
            norm.includes('/src/phase2/') ||
            /\/src\/(components\/(CalculatorsHubView|KaPropertyRiskScorer|BsaEvidencePackager|CourtEvidenceBinderPanel|AntiScamNoticeShield)\.tsx|utils\/courtBinderPdf\.ts)$/.test(
              norm
            )
          ) {
            return 'ui-tools';
          }
        }
      }
    }
  },
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts']
  }
});