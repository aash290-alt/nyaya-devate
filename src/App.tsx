import { useEffect, useState } from 'react';
import {
  ShieldCheck,
  PhoneCall,
  FileText,
  Wrench,
  Lock,
  Languages,
  BookOpen,
  Scale,
  ShieldAlert,
  Landmark,
  FileSearch,
  ArrowRight,
  CheckCircle2,
  Mail,
  Copy,
  Check,
  Sun,
  Moon,
  Calculator,
  GraduationCap,
  CreditCard,
  X
} from 'lucide-react';
import {
  BRAND,
  BRAND_ASSETS,
  EMERGENCY_HELPLINES,
  FIVE_QUESTIONS,
  PHASE1_MODULES,
  type Lang
} from './i18n/config';
import { VaultView } from './vault/VaultView';
import { ToolsHub, type ToolId } from './tools/ToolsHub';
import { WizardsHub } from './wizards/WizardsHub';
import type { WizardId } from './wizards/types';
import { PHASE4C_WIZARDS } from './wizards/phase4cTemplates';
import { GLOSSARY_TOTAL_COUNT } from './data/glossary';
import { StudentHubView } from './components/StudentHubView';
import { DailyLegalFactCard } from './components/DailyLegalFactCard';
import { LegalHealthCheckPanel } from './components/LegalHealthCheckPanel';
import { RightsCardStudioPanel } from './components/RightsCardStudioPanel';
import { SituationTriageWidget } from './components/SituationTriageWidget';
import {
  applySeoMetaToDocument,
  findCanonicalSeoRoute,
  normalizeSeoPath,
  resolveSeoRouteFromPath
} from './data/seoRoutes';
import type { DailyFactTarget } from './data/studyPracticeData';
import { WeeklyGuidesView } from './components/WeeklyGuidesView';
import type { GuideActionTarget } from './data/weeklyLegalGuides';
import { LegalHubView } from './components/LegalHubView';
import { ProPassView } from './components/ProPassView';
import { SubPageTopBar } from './components/SubPageTopBar';
import { Phase2Hub, type Phase2ModuleId } from './phase2/Phase2Hub';
import { BrandLightbox, type LightboxImageItem } from './components/BrandLightbox';
import { StatutoryContextBar, StatutoryExcerptModal } from './components/StatutoryExcerptModal';
import { MobileBottomNav, type NavTab } from './components/MobileBottomNav';
import { EmergencySosSheet } from './components/EmergencySosSheet';
import { FloatingNavDock } from './components/FloatingNavDock';
import { useNyayaHistoryValue } from './hooks/useNyayaHistoryValue';
import { useProPassEntitlement } from './hooks/useProPassEntitlement';
import { CollapsibleSection, CollapsibleSectionProvider } from './components/CollapsibleSection';
import { consumeStartupMagicLink, syncProPassFromIndexedDb } from './utils/proPassClient';
import {
  PRO_PASS_REQUEST_EVENT,
  pushNyayaNavigationState,
  readNyayaNavigationState,
  replaceNyayaNavigationState,
  urlWithPath
} from './navigationHistory';

const CONTACT_EMAIL = 'nyayadevate@gmail.com';
const THEME_STORAGE_KEY = 'nyaya-devate-theme';
const NAV_TABS = new Set<string>([
  'home',
  'tools',
  'wizards',
  'kits',
  'guides',
  'study',
  'glossary',
  'vault',
  'legal'
]);

const TAB_LABELS: Record<NavTab, { kn: string; en: string }> = {
  home: { kn: 'ಮುಖಪುಟ', en: 'Home' },
  tools: { kn: '6 ಉಚಿತ ಕಾನೂನು ಸಾಧನಗಳು & ಕ್ಯಾಲ್ಕುಲೇಟರ್‌ಗಳು', en: '6 Free Legal Tools & Calculators' },
  wizards: { kn: '11 ದಾಖಲೆ Wizards', en: '11 Document Wizards' },
  kits: { kn: 'ಸುಧಾರಿತ ನಾಗರಿಕ ಕಿಟ್‌ಗಳು', en: 'Citizen Legal Kits' },
  guides: { kn: 'ವಾರದ ಕಾನೂನು ಮಾರ್ಗದರ್ಶಿಗಳು', en: 'Weekly Legal Guides' },
  study: { kn: 'ಅಧ್ಯಯನ ಕೇಂದ್ರ', en: 'Study Hub' },
  glossary: { kn: 'ಕಾನೂನು ಶಬ್ದಕೋಶ', en: 'Legal Glossary' },
  vault: { kn: '.nyayavault ಖಾಸಗಿ ವಾಲ್ಟ್', en: '.nyayavault Private Vault' },
  legal: { kn: 'ಗೌಪ್ಯತೆ, ನಿಯಮಗಳು & ಸಂಪರ್ಕ', en: 'Privacy, Terms & Contact' }
};

export default function App() {
  const [lang, setLang] = useState<Lang>('kn');
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });
  const initialPath = typeof window !== 'undefined' ? window.location.pathname : '/';
  const initialRoute = resolveSeoRouteFromPath(initialPath);
  const initialIsVault = normalizeSeoPath(initialPath) === '/vault/';
  const initialNavState = readNyayaNavigationState();
  const initialStateTab =
    typeof initialNavState?.tab === 'string' && NAV_TABS.has(initialNavState.tab)
      ? (initialNavState.tab as NavTab)
      : undefined;

  const [tab, setTab] = useState<NavTab>(
    () =>
      initialIsVault
        ? 'vault'
        : initialRoute?.tab ?? (initialStateTab === 'glossary' ? 'study' : initialStateTab) ?? 'home'
  );
  const [, setNavIndex] = useState(() => initialNavState?.navIndex ?? 0);
  const [activeTool, setActiveTool] = useState<ToolId>(() => initialRoute?.toolId ?? 'bns-converter');
  const [activeWizard, setActiveWizard] = useState<WizardId>(() => initialRoute?.wizardId ?? 'police-bnss');
  const [activeKit, setActiveKit] = useState<Phase2ModuleId>(() => initialRoute?.kitId ?? 'ni138');
  const [toolModuleOpen, setToolModuleOpen] = useState(() => Boolean(initialRoute?.toolId ?? initialNavState?.toolModuleOpen));
  const [wizardModuleOpen, setWizardModuleOpen] = useState(() => Boolean(initialRoute?.wizardId ?? initialNavState?.wizardModuleOpen));
  const [kitModuleOpen, setKitModuleOpen] = useState(() => Boolean(initialRoute?.kitId ?? initialNavState?.kitModuleOpen));
  const [lightboxItem, setLightboxItem] = useState<LightboxImageItem | null>(null);
  const [statutoryModalId, setStatutoryModalId, backFromStatutory] = useNyayaHistoryValue<string>(
    'statutoryReader',
    null
  );
  const [proPassView, setProPassView, backFromProPass] = useNyayaHistoryValue(
    'proPassView',
    ['open'] as const
  );
  const [helplineOpen, setHelplineOpen] = useState(false);
  const [largeText, setLargeText] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [offline, setOffline] = useState(
    () => typeof navigator !== 'undefined' && navigator.onLine === false
  );
  const [offlineDismissed, setOfflineDismissed] = useState(false);
  const [proPassToast, setProPassToast] = useState<{
    kind: 'success' | 'error';
    kn: string;
    en: string;
  } | null>(null);
  const hasProPass = useProPassEntitlement();

  const alts = lang === 'kn' ? BRAND_ASSETS.altKn : BRAND_ASSETS.altEn;

  useEffect(() => {
    document.documentElement.classList.toggle('theme-light', theme === 'light');
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore storage errors in strict private modes
    }
  }, [theme]);

  useEffect(() => {
    const onOnline = () => {
      setOffline(false);
      setOfflineDismissed(false);
    };
    const onOffline = () => {
      setOffline(true);
      setOfflineDismissed(false);
    };
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  useEffect(() => {
    const onProPassRequest = () => setProPassView('open');
    window.addEventListener(PRO_PASS_REQUEST_EVENT, onProPassRequest);
    return () => window.removeEventListener(PRO_PASS_REQUEST_EVENT, onProPassRequest);
  }, [setProPassView]);

  // Automatic Cross-Device Magic Link (?pro_pass=...) & IndexedDB offline pass sync
  useEffect(() => {
    if (typeof window === 'undefined') return;
    let cancelled = false;

    const currentSearch = window.location.search;
    const params = new URLSearchParams(currentSearch);
    const hasMagicParam = params.has('pro_pass');

    if (hasMagicParam) {
      params.delete('pro_pass');
      const remainingSearch = params.toString();
      const cleanUrl = `${window.location.pathname}${remainingSearch ? `?${remainingSearch}` : ''}${window.location.hash}`;
      try {
        window.history.replaceState(window.history.state, '', cleanUrl);
      } catch {
        // ignore history errors
      }

      void consumeStartupMagicLink(currentSearch).then((res) => {
        if (cancelled || !res.found) return;
        if (res.ok) {
          setProPassToast({
            kind: 'success',
            kn: '✓ 1 ವರ್ಷದ Pro ಈ ಡಿವೈಸ್‌ನಲ್ಲೂ ಸಕ್ರಿಯಗೊಂಡಿದೆ!',
            en: '✓ 1-Year Pro Pass activated on this device!'
          });
        } else {
          setProPassToast({
            kind: 'error',
            kn: res.errorKn || 'ಈ Pro ಪಾಸ್ ಲಿಂಕ್ ಅಮಾನ್ಯವಾಗಿದೆ ಅಥವಾ ಅವಧಿ ಮುಗಿದಿದೆ.',
            en: res.errorEn || 'This Pro Pass link is invalid or expired.'
          });
        }
      });
    } else {
      void syncProPassFromIndexedDb();
    }

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!proPassToast) return;
    const timer = window.setTimeout(() => setProPassToast(null), 5500);
    return () => window.clearTimeout(timer);
  }, [proPassToast]);

  useEffect(() => {
    document.documentElement.classList.toggle('text-scale-lg', largeText);
    return () => {
      document.documentElement.classList.remove('text-scale-lg');
    };
  }, [largeText]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (tab === 'vault') {
      document.title =
        lang === 'kn'
          ? '.nyayavault — 100% ಗೌಪ್ಯ ಕೇಸ್ ವಾಲ್ಟ್ | ನ್ಯಾಯ ದೇವತೆ'
          : '.nyayavault — 100% Private Local Case Vault | Nyaya Devate';
      const state = replaceNyayaNavigationState(
        {
          tab,
          toolId: null,
          wizardId: null,
          kitId: null,
          toolModuleOpen: false,
          wizardModuleOpen: false,
          kitModuleOpen: false
        },
        urlWithPath('/vault/')
      );
      setNavIndex((current) => (current === state.navIndex ? current : state.navIndex));
      return;
    }
    const route = findCanonicalSeoRoute({
      tab,
      activeTool: toolModuleOpen ? activeTool : null,
      activeWizard: wizardModuleOpen ? activeWizard : null,
      activeKit: kitModuleOpen ? activeKit : null,
      currentPath: window.location.pathname
    });
    applySeoMetaToDocument(route, lang);
    const state = replaceNyayaNavigationState(
      {
        tab,
        toolId: toolModuleOpen ? activeTool : null,
        wizardId: wizardModuleOpen ? activeWizard : null,
        kitId: kitModuleOpen ? activeKit : null,
        toolModuleOpen,
        wizardModuleOpen,
        kitModuleOpen
      },
      urlWithPath(route.path)
    );
    setNavIndex((current) => (current === state.navIndex ? current : state.navIndex));
  }, [tab, activeTool, activeWizard, activeKit, toolModuleOpen, wizardModuleOpen, kitModuleOpen, lang]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onPopState = (event: PopStateEvent) => {
      const p = window.location.pathname;
      const navState = readNyayaNavigationState(event.state);
      if (navState) {
        setNavIndex(navState.navIndex);
        const stateTab =
          typeof navState.tab === 'string' && NAV_TABS.has(navState.tab)
            ? (navState.tab as NavTab)
            : null;
        if (stateTab) setTab(stateTab === 'glossary' ? 'study' : stateTab);
        const matched = resolveSeoRouteFromPath(p);
        if (stateTab === 'tools') {
          setToolModuleOpen(Boolean(navState.toolModuleOpen ?? matched?.toolId));
          if (matched?.toolId) setActiveTool(matched.toolId);
        }
        if (stateTab === 'wizards') {
          setWizardModuleOpen(Boolean(navState.wizardModuleOpen ?? matched?.wizardId));
          if (matched?.wizardId) setActiveWizard(matched.wizardId);
        }
        if (stateTab === 'kits') {
          setKitModuleOpen(Boolean(navState.kitModuleOpen ?? matched?.kitId));
          if (matched?.kitId) setActiveKit(matched.kitId);
        }
        return;
      }
      setNavIndex(0);
      if (normalizeSeoPath(p) === '/vault/') {
        setTab('vault');
        return;
      }
      const matched = resolveSeoRouteFromPath(p);
      if (matched) {
        setTab(matched.tab);
        if (matched.tab === 'tools') {
          setToolModuleOpen(Boolean(matched.toolId));
          if (matched.toolId) setActiveTool(matched.toolId);
        }
        if (matched.tab === 'wizards') {
          setWizardModuleOpen(Boolean(matched.wizardId));
          if (matched.wizardId) setActiveWizard(matched.wizardId);
        }
        if (matched.tab === 'kits') {
          setKitModuleOpen(Boolean(matched.kitId));
          if (matched.kitId) setActiveKit(matched.kitId);
        }
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateTo = (next: NavTab) => {
    const targetPath =
      next === 'vault'
        ? '/vault/'
        : findCanonicalSeoRoute({
            tab: next,
            activeTool: null,
            activeWizard: null,
            activeKit: null,
            currentPath: window.location.pathname
          }).path;
    const currentNav = readNyayaNavigationState();
    const sameHub =
      currentNav?.tab === next &&
      currentNav.toolModuleOpen !== true &&
      currentNav.wizardModuleOpen !== true &&
      currentNav.kitModuleOpen !== true &&
      currentNav.studyModule == null &&
      currentNav.guideSection == null &&
      currentNav.guideDetail == null &&
      currentNav.calculatorTab == null &&
      currentNav.legalSection == null &&
      currentNav.kjsMode == null;
    if (!sameHub || normalizeSeoPath(window.location.pathname) !== normalizeSeoPath(targetPath)) {
      const state = pushNyayaNavigationState(
        {
          tab: next,
          toolId: activeTool,
          wizardId: activeWizard,
          kitId: activeKit,
          toolModuleOpen: false,
          wizardModuleOpen: false,
          kitModuleOpen: false,
          studyModule: null,
          guideSection: null,
          guideDetail: null,
          calculatorTab: null,
          legalSection: null,
          kjsMode: null,
          mythView: 'game',
          homeSituation: null,
          forumTriageDomain: null,
          grievanceTrack: null,
          vaultCaseId: null,
          statutoryReader: null
        },
        urlWithPath(targetPath)
      );
      setNavIndex(state.navIndex);
    }
    setTab(next);
    setToolModuleOpen(false);
    setWizardModuleOpen(false);
    setKitModuleOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openKarnatakaCourts = () => {
    navigateTo('legal');
    pushNyayaNavigationState({ legalSection: 'courts' });
  };

  const showModuleHubFallback = (hubTab: 'tools' | 'wizards' | 'kits') => {
    const route = findCanonicalSeoRoute({
      tab: hubTab,
      activeTool: null,
      activeWizard: null,
      activeKit: null,
      currentPath: window.location.pathname
    });
    const state = replaceNyayaNavigationState(
      {
        tab: hubTab,
        toolId: null,
        wizardId: null,
        kitId: null,
        toolModuleOpen: false,
        wizardModuleOpen: false,
        kitModuleOpen: false
      },
      urlWithPath(route.path)
    );
    setNavIndex(state.navIndex);
    setTab(hubTab);
    setToolModuleOpen(false);
    setWizardModuleOpen(false);
    setKitModuleOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoBack = () => {
    const current = readNyayaNavigationState();
    if (current && current.navIndex > 0) {
      window.history.back();
      return;
    }
    if (tab === 'tools' && toolModuleOpen) {
      showModuleHubFallback('tools');
      return;
    }
    if (tab === 'wizards' && wizardModuleOpen) {
      showModuleHubFallback('wizards');
      return;
    }
    if (tab === 'kits' && kitModuleOpen) {
      showModuleHubFallback('kits');
      return;
    }
    if (tab !== 'home') navigateTo('home');
  };

  const openTool = (id: ToolId) => {
    if (tab !== 'tools' || toolModuleOpen) navigateTo('tools');
    const route = findCanonicalSeoRoute({
      tab: 'tools',
      activeTool: id,
      activeWizard: null,
      activeKit: null,
      currentPath: window.location.pathname
    });
    const state = pushNyayaNavigationState(
      {
        tab: 'tools',
        toolId: id,
        wizardId: null,
        kitId: null,
        toolModuleOpen: true,
        wizardModuleOpen: false,
        kitModuleOpen: false,
        studyModule: null,
        guideSection: null,
        guideDetail: null,
        calculatorTab: null,
        kjsMode: null,
        mythView: 'game'
      },
      urlWithPath(route.path)
    );
    setNavIndex(state.navIndex);
    setTab('tools');
    setActiveTool(id);
    setToolModuleOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openKit = (id: Phase2ModuleId) => {
    if (tab !== 'kits' || kitModuleOpen) navigateTo('kits');
    const route = findCanonicalSeoRoute({
      tab: 'kits',
      activeTool: null,
      activeWizard: null,
      activeKit: id,
      currentPath: window.location.pathname
    });
    const state = pushNyayaNavigationState(
      {
        tab: 'kits',
        toolId: null,
        wizardId: null,
        kitId: id,
        toolModuleOpen: false,
        wizardModuleOpen: false,
        kitModuleOpen: true,
        studyModule: null,
        guideSection: null,
        guideDetail: null,
        calculatorTab: null,
        kjsMode: null,
        mythView: 'game'
      },
      urlWithPath(route.path)
    );
    setNavIndex(state.navIndex);
    setTab('kits');
    setActiveKit(id);
    setKitModuleOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGuideAction = (target: GuideActionTarget) => {
    if (target.kind === 'wizard') {
      openWizard(target.id);
    } else if (target.kind === 'tool') {
      openTool(target.id);
    } else {
      openKit(target.id);
    }
  };

  const handleDailyFactAction = (target: DailyFactTarget) => {
    if (target.kind === 'study') {
      navigateTo('study');
    } else if (target.kind === 'guides') {
      navigateTo('guides');
    } else {
      handleGuideAction(target);
    }
  };

  const openWizard = (id: WizardId) => {
    if (tab !== 'wizards' || wizardModuleOpen) navigateTo('wizards');
    const route = findCanonicalSeoRoute({
      tab: 'wizards',
      activeTool: null,
      activeWizard: id,
      activeKit: null,
      currentPath: window.location.pathname
    });
    const state = pushNyayaNavigationState(
      {
        tab: 'wizards',
        toolId: null,
        wizardId: id,
        kitId: null,
        toolModuleOpen: false,
        wizardModuleOpen: true,
        kitModuleOpen: false,
        studyModule: null,
        guideSection: null,
        guideDetail: null,
        calculatorTab: null,
        kjsMode: null,
        mythView: 'game'
      },
      urlWithPath(route.path)
    );
    setNavIndex(state.navIndex);
    setTab('wizards');
    setActiveWizard(id);
    setWizardModuleOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openProPass = () => {
    setProPassView('open');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      setEmailCopied(false);
    }
  };

  const openCompactIconLightbox = () =>
    setLightboxItem({
      src: BRAND_ASSETS.compactIcon,
      alt: alts.compactIcon,
      titleKn: 'ನ್ಯಾಯ ದೇವತೆ — ಅಧಿಕೃತ ಚಿಹ್ನೆ',
      titleEn: 'NYAYA DEVATE — Official Emblem Icon',
      captionKn: 'ನ್ಯಾಯ, ಸಮಾನತೆ ಮತ್ತು ಗೌಪ್ಯತೆಯ ಸಂಕೇತ',
      captionEn: 'Symbol of Justice, Balance & Citizen Privacy'
    });

  const openPrimaryLogoLightbox = () =>
    setLightboxItem({
      src: BRAND_ASSETS.primaryLogo,
      alt: alts.primaryLogo,
      titleKn: 'ನ್ಯಾಯ ದೇವತೆ — ಮುಖ್ಯ ಬ್ರ್ಯಾಂಡ್ ಲೋಗೋ',
      titleEn: 'NYAYA DEVATE — Primary Institutional Emblem',
      captionKn: 'ಹಕ್ಕುಗಳನ್ನು ತಿಳಿಯಿರಿ • ನ್ಯಾಯ ಪಡೆಯಿರಿ • ನೆಮ್ಮದಿಯಿಂದ ಜೀವಿಸಿರಿ',
      captionEn: 'Know Your Rights • Seek Justice • Live Peacefully'
    });

  const openOfficialSealLightbox = () =>
    setLightboxItem({
      src: BRAND_ASSETS.officialSeal,
      alt: alts.officialSeal,
      titleKn: 'ನ್ಯಾಯ ದೇವತೆ — ಅಧಿಕೃತ ಮುದ್ರೆ (Official Seal)',
      titleEn: 'NYAYA DEVATE — Official Institutional Seal',
      captionKn: 'Legal Intelligence Platform — ಸಾರ್ವಜನಿಕ ಕಾನೂನು ಅರಿವು & ಪೂರ್ವಸಿದ್ಧತೆ',
      captionEn: 'Legal Intelligence Platform — Public Legal Awareness & Preparation'
    });

  const trustPillars = [
    {
      icon: ShieldCheck,
      titleKn: '100% ಸ್ಥಳೀಯ ಗೌಪ್ಯತೆ',
      titleEn: '100% Local Privacy',
      subKn: 'AES-256-GCM • ಅಪ್‌ಲೋಡ್ ಅಗತ್ಯವಿಲ್ಲ',
      subEn: 'AES-256-GCM • Zero Server Upload'
    },
    {
      icon: Landmark,
      titleKn: 'BNS • BNSS • BSA',
      titleEn: 'BNS • BNSS • BSA',
      subKn: '2024 ರ ಹೊಸ ಕಾಯ್ದೆಗಳಿಗೆ ನವೀಕೃತ',
      subEn: 'Updated for 2024 Criminal Codes'
    },
    {
      icon: FileText,
      titleKn: 'ಕನ್ನಡ & ಇಂಗ್ಲಿಷ್ ರಫ್ತು',
      titleEn: 'Bilingual PDF & DOCX',
      subKn: 'ಪ್ರಿಂಟ್-ಸಿದ್ಧ PDF ಮತ್ತು Word ಫೈಲ್',
      subEn: 'Crisp Kannada PDF & Editable Word'
    },
    {
      icon: CheckCircle2,
      titleKn: 'ಶೂನ್ಯ ಜಾಹೀರಾತು (BCI 36)',
      titleEn: 'Zero Ads (BCI Rule 36)',
      subKn: 'ವಕೀಲರ ಲೀಡ್ ಮಾರಾಟವಿಲ್ಲ • ಉಚಿತ',
      subEn: 'No Lawyer Solicitation • Free'
    }
  ] as const;

  const citizenSituations = [
    {
      id: 'police',
      num: '01',
      icon: Landmark,
      accent: 'text-gold-300 bg-gold-500/15 border-gold-500/30',
      titleKn: 'ಪೊಲೀಸ್ FIR ದಾಖಲಿಸಿಲ್ಲವೇ?',
      titleEn: 'Police Refused to File FIR?',
      descKn: 'BNSS Sec. 173 ಠಾಣೆ ದೂರು ಅಥವಾ SP/DCP ಮೇಲ್ಮನವಿ ಕರಡು.',
      descEn: 'SHO complaint (Sec. 173) or SP/DCP written escalation.',
      ctaKn: 'ದೂರು ಕರಡು ರಚಿಸಿ',
      ctaEn: 'Draft Complaint',
      onClick: () => openWizard('police-bnss')
    },
    {
      id: 'cyber',
      num: '02',
      icon: ShieldAlert,
      accent: 'text-red-300 bg-red-500/15 border-red-500/30',
      titleKn: 'ಸೈಬರ್ ವಂಚನೆ / ನಕಲಿ ಕರೆ?',
      titleEn: 'Cyber Fraud or Scam Call?',
      descKn: '1930 ತುರ್ತು ಕ್ರಮಗಳು ಮತ್ತು ನಕಲಿ "ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್" ಪರಿಶೀಲನೆ.',
      descEn: '1930 Golden Hour steps & fake police/CBI call check.',
      ctaKn: 'ಕರೆ ಪರಿಶೀಲಿಸಿ',
      ctaEn: 'Verify Call',
      onClick: () => openTool('cyber-fraud')
    },
    {
      id: 'consumer',
      num: '03',
      icon: Scale,
      accent: 'text-emerald-300 bg-emerald-500/15 border-emerald-500/30',
      titleKn: 'ಕಂಪನಿ / ಮಾರಾಟಗಾರರ ಮೋಸವೇ?',
      titleEn: 'Product or Service Fraud?',
      descKn: 'ಆಯೋಗದ ವ್ಯಾಪ್ತಿ ಗುರುತಿಸಿ, e-Jagriti ಗ್ರಾಹಕ ದೂರು ಕರಡು ಪಡೆಯಿರಿ.',
      descEn: 'Jurisdiction check & e-Jagriti consumer filing draft.',
      ctaKn: 'ಗ್ರಾಹಕ ದೂರು ರಚಿಸಿ',
      ctaEn: 'Draft Filing',
      onClick: () => openWizard('consumer')
    },
    {
      id: 'rti',
      num: '04',
      icon: FileSearch,
      accent: 'text-sky-300 bg-sky-500/15 border-sky-500/30',
      titleKn: 'ಸರ್ಕಾರಿ ಮಾಹಿತಿ (RTI) ಬೇಕೇ?',
      titleEn: 'Need Government Records?',
      descKn: 'ಕರ್ನಾಟಕ / ಕೇಂದ್ರ ಇಲಾಖೆಗೆ ತಿರಸ್ಕಾರ-ರಹಿತ RTI ಅರ್ಜಿ ಬರೆಯಿರಿ.',
      descEn: 'Rejection-proof RTI applications & First Appeals.',
      ctaKn: 'RTI ಅರ್ಜಿ ಬರೆಯಿರಿ',
      ctaEn: 'Draft RTI',
      onClick: () => openWizard('rti')
    }
  ] as const;

  const viewKey = `${tab}-${tab === 'tools' ? activeTool : tab === 'wizards' ? activeWizard : 'main'}`;

  return (
    <CollapsibleSectionProvider>
    <div className="relative min-h-screen w-full max-w-full overflow-x-clip text-ivory flex flex-col">
      {offline && !offlineDismissed && (
        <div
          role="status"
          aria-live="polite"
          className="no-print relative z-50 flex min-h-9 items-center justify-center gap-2 border-b border-amber-500/20 bg-[#F8F7F4] px-3 py-1.5 text-center text-[11px] font-medium leading-relaxed text-slate-700 dark:bg-[#121D33] dark:text-amber-100"
        >
          <span>
            {lang === 'kn'
              ? 'ಆಫ್‌ಲೈನ್ ಮೋಡ್ — ಕಾನೂನು ಮಾರ್ಗದರ್ಶಿ & ಅರ್ಜಿ ಕರಡುಗಳು ಈಗಲೂ ಸುರಕ್ಷಿತವಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತವೆ'
              : 'Offline Mode — Legal guides & drafts still work privately on your device'}
          </span>
          <button
            type="button"
            aria-label={lang === 'kn' ? 'ಆಫ್‌ಲೈನ್ ಸೂಚನೆ ಮುಚ್ಚಿ' : 'Dismiss offline notice'}
            onClick={() => setOfflineDismissed(true)}
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full hover:bg-amber-500/10"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
      {/* Subtle Institutional Seal Watermark on all inner pages (hidden on Home & Print) */}
      {tab !== 'home' && (
        <div
          id="inner-page-seal-watermark"
          aria-hidden="true"
          className="no-print pointer-events-none select-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden"
        >
          <img
            src="/assets/seal-official.png"
            alt=""
            className="seal-watermark-img w-[340px] sm:w-[480px] lg:w-[580px] max-w-[84vw] aspect-square rounded-full object-contain opacity-[0.18]"
          />
        </div>
      )}
      {/* Subtle Architectural Lattice Backdrop */}
      <div
        aria-hidden="true"
        className="no-print pointer-events-none fixed inset-0 institutional-grid opacity-60 -z-10"
      />

      {/* Sovereign Single-Row Glass Header — Compact 60px Height, Brand Never Truncates */}
      <header className="no-print sticky top-0 z-30 w-full max-w-full overflow-x-clip bg-navy-950/90 backdrop-blur-xl border-b border-gold-500/20">
        <div className="max-w-6xl mx-auto px-2.5 sm:px-6 h-[60px] flex items-center justify-between gap-1.5 sm:gap-3">
          {/* Unbreakable Stacked Brand Lockup */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={openCompactIconLightbox}
              aria-label={lang === 'kn' ? 'ಲೋಗೋ ದೊಡ್ಡದಾಗಿ ನೋಡಿ' : 'Zoom brand icon'}
              className="group rounded-full cursor-zoom-in shrink-0"
            >
              <img
                src={BRAND_ASSETS.compactIcon}
                alt={alts.compactIcon}
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover bg-black ring-1 ring-gold-400/60 group-hover:scale-105 group-hover:ring-gold-300 transition duration-300"
              />
            </button>
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className="text-left shrink-0"
            >
              <div className="text-[15px] sm:text-[18px] font-bold text-gold-300 leading-none tracking-wide whitespace-nowrap">
                {BRAND.knName}
              </div>
              <div className="text-[8.5px] sm:text-[9.5px] font-serifLegal uppercase tracking-[0.16em] sm:tracking-[0.22em] text-ivory/70 mt-1 leading-none whitespace-nowrap">
                {BRAND.enName}
              </div>
            </button>
          </div>

          {/* Clean Editorial Desktop Navigation */}
          <nav
            aria-label={lang === 'kn' ? 'ಮುಖ್ಯ ನ್ಯಾವಿಗೇಷನ್' : 'Primary navigation'}
            className="hidden lg:flex items-center gap-0.5 xl:gap-1.5 min-w-0 overflow-x-auto no-scrollbar"
          >
            {(
              [
                ['home', 'ಮುಖಪುಟ', 'Home'],
                ['tools', 'ಸಾಧನಗಳು', 'Tools'],
                ['wizards', 'Wizards', 'Wizards'],
                ['kits', 'ಕಿಟ್‌ಗಳು', 'Kits'],
                ['guides', 'ಮಾರ್ಗದರ್ಶಿಗಳು', 'Guides'],
                ['study', 'ಅಧ್ಯಯನ & ಶಬ್ದಕೋಶ', 'Study & Glossary'],
                ['vault', '.nyayavault', '.nyayavault'],
                ['legal', 'ನಿಯಮಗಳು', 'Legal']
              ] as const
            ).map(([id, kn, en]) => {
              const active = tab === id;
              const isVault = id === 'vault';
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => navigateTo(id)}
                  className={`relative px-2 xl:px-2.5 py-2 text-[12px] xl:text-[13px] font-medium whitespace-nowrap shrink-0 transition duration-300 ${
                    active
                      ? isVault
                        ? 'text-emerald-300'
                        : 'text-gold-300'
                      : isVault
                        ? 'text-emerald-300/80 hover:text-emerald-200'
                        : 'text-ivory/75 hover:text-ivory'
                  }`}
                >
                  {lang === 'kn' ? kn : en}
                  <span
                    className={`absolute left-2.5 right-2.5 -bottom-[1px] h-[2px] rounded-full transition-all duration-300 ${
                      active
                        ? isVault
                          ? 'bg-emerald-500 opacity-100'
                          : 'bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500 opacity-100'
                        : 'opacity-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Compact Utility Controls: SOS Helpline + Dark/Light + Text Size + Language */}
          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setHelplineOpen(true)}
              aria-label={lang === 'kn' ? 'ತುರ್ತು ಸಹಾಯವಾಣಿಗಳು' : 'Emergency helplines'}
              title={lang === 'kn' ? 'ತುರ್ತು ಸಹಾಯವಾಣಿಗಳು (112, 1930, 181, 14567, 15100)' : 'Emergency SOS Helplines'}
              className="inline-flex items-center justify-center gap-1 min-h-10 px-2 sm:px-2.5 py-1.5 rounded-xl border border-rose-500/45 bg-rose-950/40 hover:bg-rose-900/50 text-rose-200 text-[11px] sm:text-xs font-bold whitespace-nowrap tactile-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
            >
              <PhoneCall className="w-3.5 h-3.5 shrink-0" />
              <span className="max-[375px]:hidden">SOS</span>
            </button>

            <button
              type="button"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label={
                theme === 'dark'
                  ? lang === 'kn'
                    ? 'ಲೈಟ್ ಮೋಡ್‌ಗೆ ಬದಲಿಸಿ'
                    : 'Switch to light mode'
                  : lang === 'kn'
                    ? 'ಡಾರ್ಕ್ ಮೋಡ್‌ಗೆ ಬದಲಿಸಿ'
                    : 'Switch to dark mode'
              }
              title={
                theme === 'dark'
                  ? lang === 'kn'
                    ? 'ಲೈಟ್ ಮೋಡ್ (ಹಗಲು)'
                    : 'Light Mode'
                  : lang === 'kn'
                    ? 'ಡಾರ್ಕ್ ಮೋಡ್ (ರಾತ್ರಿ)'
                    : 'Dark Mode'
              }
              className="min-h-10 min-w-10 rounded-xl border border-gold-500/30 bg-navy-900/90 hover:border-gold-400/60 text-gold-300 flex items-center justify-center tactile-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setLargeText((v) => !v)}
              aria-pressed={largeText}
              title={lang === 'kn' ? 'ಅಕ್ಷರ ಗಾತ್ರ ಬದಲಿಸಿ' : 'Toggle larger reading text'}
              className={`min-h-10 min-w-10 px-2 py-1.5 rounded-xl border text-[11px] sm:text-xs font-bold tactile-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${
                largeText
                  ? 'bg-gold-500/20 border-gold-400/55 text-gold-200'
                  : 'bg-navy-900/90 border-gold-500/25 text-slateMuted hover:text-ivory'
              }`}
            >
              {lang === 'kn' ? (largeText ? 'ಅ−' : 'ಅ+') : largeText ? 'A−' : 'A+'}
            </button>

            <button
              type="button"
              onClick={() => setLang(lang === 'kn' ? 'en' : 'kn')}
              aria-label={lang === 'kn' ? 'Switch to English' : 'ಕನ್ನಡಕ್ಕೆ ಬದಲಿಸಿ'}
              title={lang === 'kn' ? 'Switch to English' : 'ಕನ್ನಡಕ್ಕೆ ಬದಲಿಸಿ'}
              className="inline-flex items-center justify-center gap-1 min-h-10 px-2 sm:px-2.5 max-[375px]:px-1.5 py-1.5 rounded-xl border border-gold-500/45 bg-navy-900/90 hover:bg-navy-800 text-gold-200 text-[11px] sm:text-xs font-bold whitespace-nowrap tactile-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              <Languages className="w-3.5 h-3.5 text-gold-400 shrink-0 max-[375px]:hidden" />
              <span>{lang === 'kn' ? 'English' : 'ಕನ್ನಡ'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content — Balanced First-Screen Rhythm */}
      <main className="relative z-10 flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-3 pb-24 md:pt-5 lg:pb-12" data-inner-glass={tab !== 'home' ? 'true' : undefined}>
        {/* Contextual sub-page navigation */}
        {tab !== 'home' && (
          <SubPageTopBar
            lang={lang}
            title={lang === 'kn' ? TAB_LABELS[tab].kn : TAB_LABELS[tab].en}
            onBack={handleGoBack}
            className="app-subpage-top-bar no-print mb-5"
          />
        )}

        {/* Slow-Motion Petal Unfold Wrapper */}
        <div
          key={viewKey}
          data-script={tab === 'home' ? lang : undefined}
          className={tab === 'home' ? 'nd-view-enter home-civic' : 'nd-view-enter space-y-7 md:space-y-8'}
        >
          {tab === 'vault' ? (
            <VaultView lang={lang} />
          ) : tab === 'tools' ? (
            <ToolsHub
              lang={lang}
              activeTool={activeTool}
              moduleOpen={toolModuleOpen}
              onSelectTool={openTool}
              onBackToHub={handleGoBack}
            >
              {toolModuleOpen && (
                <StatutoryContextBar lang={lang} entryId={activeTool} onOpenReader={setStatutoryModalId} />
              )}
            </ToolsHub>
          ) : tab === 'wizards' ? (
            <WizardsHub
              lang={lang}
              activeWizard={activeWizard}
              moduleOpen={wizardModuleOpen}
              onSelectWizard={openWizard}
              onBackToHub={handleGoBack}
            >
              {wizardModuleOpen && (
                <StatutoryContextBar lang={lang} entryId={activeWizard} onOpenReader={setStatutoryModalId} />
              )}
            </WizardsHub>
          ) : tab === 'kits' ? (
            <Phase2Hub
              lang={lang}
              activeModule={activeKit}
              moduleOpen={kitModuleOpen}
              onSelectModule={openKit}
              onBackToHub={handleGoBack}
            >
              {kitModuleOpen && (
                <StatutoryContextBar lang={lang} entryId={activeKit} onOpenReader={setStatutoryModalId} />
              )}
            </Phase2Hub>
          ) : tab === 'guides' ? (
            <WeeklyGuidesView
              lang={lang}
              onOpenAction={handleGuideAction}
              onOpenStatutory={setStatutoryModalId}
              onOpenKarnatakaCourts={openKarnatakaCourts}
            />
          ) : tab === 'study' ? (
            <StudentHubView lang={lang} />
          ) : tab === 'legal' ? (
            <LegalHubView lang={lang} onOpenProPass={openProPass} />
          ) : (
            <>
              {/* Compact Sovereign Hero — Fits Above the Fold Together with All 4 Petals */}
              <section className="home-hero relative py-0.5 md:py-1">
                <div className="grid md:grid-cols-12 gap-4 lg:gap-8 items-center">
                  {/* Left: Crisp Typography, Trust Strip & Touch-Friendly CTAs */}
                  <div className="md:col-span-7 space-y-3 text-center md:text-left min-w-0">
                    <h1 className={`font-bold text-gold-300 text-pretty ${lang === 'kn' ? 'text-[1.05rem] sm:text-[1.5rem] leading-[1.5]' : 'text-[1.1rem] sm:text-[1.55rem] leading-[1.3] font-serifLegal'}`}>
                      {lang === 'kn'
                        ? 'ಅರಿವೇ ರಕ್ಷೆ • ನ್ಯಾಯವೇ ಗುರಿ'
                        : 'Awareness is Protection • Justice is the Goal'}
                    </h1>

                    <p className={`text-slateMuted text-pretty max-w-2xl mx-auto md:mx-0 ${lang === 'kn' ? 'text-[12.5px] sm:text-[14.5px] leading-[1.55]' : 'text-[12.5px] sm:text-sm leading-[1.5]'}`}>
                      {lang === 'kn'
                        ? 'ಹೊಸ BNS/BNSS/BSA ಕಾನೂನು ಅರಿವು, ಕನ್ನಡ-ಇಂಗ್ಲಿಷ್ ಅರ್ಜಿ ಕರಡು ಮತ್ತು ಕರ್ನಾಟಕದ ಕೋರ್ಟ್ ಮಾಹಿತಿ — ನಿಮ್ಮ ಫೋನ್‌ನಲ್ಲೇ 100% ಸುರಕ್ಷಿತ.'
                        : 'New BNS/BNSS/BSA legal awareness, Kannada-English application drafts, and Karnataka court information — 100% private on your phone.'}
                    </p>

                    <div className="inline-flex max-w-full items-center justify-center gap-1.5 px-3 py-1.5 rounded-full bg-navy-900/80 border border-gold-500/25 text-[10.5px] sm:text-[11.5px] font-semibold text-gold-200/95">
                      <Lock className="w-3 h-3 shrink-0 text-emerald-300" />
                      <span className="text-pretty">
                        {lang === 'kn'
                          ? '100% ಖಾಸಗಿ • ಆಫ್‌ಲೈನ್ • BCI Rule 36'
                          : '100% Private • Offline • BCI Rule 36'}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 w-full max-w-md mx-auto md:mx-0 pt-0.5">
                      <button
                        type="button"
                        onClick={() => openTool('bns-converter')}
                        className="hero-tools-cta h-11 w-full inline-flex items-center justify-center gap-1.5 px-2 rounded-xl text-[13px] sm:text-sm font-bold whitespace-nowrap tactile-press"
                      >
                        <Wrench className="w-4 h-4 shrink-0" />
                        {lang === 'kn' ? 'ಸಾಧನಗಳು' : 'Legal Tools'}
                      </button>
                      <button
                        type="button"
                        onClick={() => navigateTo('vault')}
                        className={`h-11 w-full inline-flex items-center justify-center gap-1.5 px-2 rounded-xl border border-emerald-400/40 bg-emerald-500/15 hover:bg-emerald-500/25 text-[13px] sm:text-sm font-semibold whitespace-nowrap tactile-press ${
                          theme === 'light' ? 'text-emerald-900' : 'text-emerald-200'
                        }`}
                      >
                        <Lock className="w-4 h-4 shrink-0" />
                        {lang === 'kn' ? 'ಖಾಸಗಿ ವಾಲ್ಟ್' : 'Case Vault'}
                      </button>
                    </div>
                  </div>

                  {/* Right: Circular Sovereign Medallion with Ornate Gold Prabhavali & Radiating Prabhe */}
                  <div className="md:col-span-5 flex items-center justify-center py-0.5 sm:py-1">
                    <div className="relative flex items-center justify-center w-[152px] h-[152px] sm:w-[216px] sm:h-[216px] md:w-[240px] md:h-[240px]">
                      {/* Layer 1: Wide Spreading Golden Aura (Prabhe) */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none emblem-prabhe-outer absolute -inset-8 sm:-inset-10 rounded-full"
                      />
                      {/* Layer 2: Soft Rotating Golden Light Rays */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none emblem-prabhe-rays absolute -inset-5 sm:-inset-7 rounded-full"
                      />
                      {/* Layer 3: Ornate Royal Gold Filigree / Prabhavali Ring */}
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 280 280"
                        className="pointer-events-none emblem-prabhavali-svg absolute inset-0 w-full h-full"
                      >
                        <defs>
                          <linearGradient id="nyayaGoldRing" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#fdf1cb" />
                            <stop offset="32%" stopColor="#dfb458" />
                            <stop offset="68%" stopColor="#9c6f1b" />
                            <stop offset="100%" stopColor="#f5de98" />
                          </linearGradient>
                        </defs>

                        {/* Outer Delicate Beaded Gold Halo */}
                        <circle
                          cx="140"
                          cy="140"
                          r="134"
                          fill="none"
                          stroke="url(#nyayaGoldRing)"
                          strokeWidth="1.8"
                          strokeDasharray="1.5 7.2"
                          strokeLinecap="round"
                          opacity="0.9"
                        />

                        {/* 24 Classical Gold Lotus Petals & Inter-Petal Pearls */}
                        {Array.from({ length: 24 }, (_, idx) => {
                          const angle = idx * 15;
                          const isCardinal = idx % 3 === 0;
                          return (
                            <g key={angle} transform={`rotate(${angle} 140 140)`}>
                              <path
                                d={
                                  isCardinal
                                    ? 'M 140 10 Q 147 19 140 26 Q 133 19 140 10 Z'
                                    : 'M 140 14 Q 145.5 20.5 140 26 Q 134.5 20.5 140 14 Z'
                                }
                                fill="url(#nyayaGoldRing)"
                                opacity={isCardinal ? '0.96' : '0.82'}
                              />
                              <circle
                                cx="140"
                                cy="21"
                                r="1.7"
                                fill="#fdf1cb"
                                opacity="0.88"
                                transform="rotate(7.5 140 140)"
                              />
                            </g>
                          );
                        })}

                        {/* Double Metallic Bevel Border Embracing the Black Medallion */}
                        <circle
                          cx="140"
                          cy="140"
                          r="113.5"
                          fill="none"
                          stroke="url(#nyayaGoldRing)"
                          strokeWidth="1.2"
                          opacity="0.85"
                        />
                        <circle
                          cx="140"
                          cy="140"
                          r="109"
                          fill="none"
                          stroke="url(#nyayaGoldRing)"
                          strokeWidth="2.8"
                        />
                      </svg>

                      {/* Inner Black Circular Medallion (Click to Zoom Lightbox) */}
                      <button
                        type="button"
                        onClick={openPrimaryLogoLightbox}
                        aria-label={lang === 'kn' ? 'ಮುಖ್ಯ ಲೋಗೋ ದೊಡ್ಡದಾಗಿ ನೋಡಿ' : 'View primary emblem full size'}
                        className="group relative z-10 emblem-medallion w-[77%] h-[77%] rounded-full border border-gold-400/70 hover:border-gold-200 p-2 flex items-center justify-center overflow-hidden cursor-zoom-in transition duration-500"
                      >
                        <img
                          src={BRAND_ASSETS.primaryLogo}
                          alt={alts.primaryLogo}
                          className="w-full h-full object-contain emblem-img-dissolve group-hover:scale-105 transition duration-500 ease-out"
                        />
                      </button>
                    </div>
                  </div>
                </div>
              </section>
              {/* Citizen Situation Petals — Complete & Uncut Above the Fold */}
              <SituationTriageWidget
                lang={lang}
                onOpenWizard={openWizard}
                onOpenTool={openTool}
                onOpenKit={openKit}
              />

              {/* Stitch 3-Second Quick Hub: 4 Distinct Pastel-Tinted Core Cards + Compact ₹99 Pass Banner */}
              <section id="stitch-core-grid" className="home-hub space-y-3 sm:space-y-3.5 min-w-0" aria-label={lang === 'kn' ? 'ಮುಖ್ಯ ಕಾನೂನು ಸೇವೆಗಳು' : 'Core legal modules'}>
                <div className="flex items-end justify-between gap-3 min-w-0 px-0.5">
                  <h3 className={`font-bold text-ivory text-pretty min-w-0 ${lang === 'kn' ? 'text-[15px] sm:text-base leading-[1.58]' : 'text-[15px] sm:text-base leading-snug'}`}>
                    {lang === 'kn' ? 'ಒಂದು ಟ್ಯಾಪ್‌ನಲ್ಲಿ ಆರಂಭಿಸಿ' : 'Start with one tap'}
                  </h3>
                  <span className="home-gold-badge shrink-0 text-[11px] font-bold px-2.5 py-1">
                    {lang === 'kn' ? '4 ಸೇವೆಗಳು' : '4 services'}
                  </span>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 items-stretch">
                  <button
                    type="button"
                    onClick={() => navigateTo('wizards')}
                    className="stitch-card home-hub-card h-full min-w-0 rounded-[20px] p-3.5 sm:p-5 text-left flex flex-col justify-between gap-3 tactile-press"
                  >
                    <div className="flex flex-col gap-3 min-w-0 flex-1">
                      <div className="w-11 h-11 rounded-2xl stitch-tint-draft flex items-center justify-center shrink-0">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div className="space-y-1.5 min-w-0 flex-1">
                        <h3 className={`font-bold text-ivory text-pretty ${lang === 'kn' ? 'text-[13.5px] sm:text-[15px] leading-[1.6]' : 'text-sm sm:text-[15px] leading-[1.4]'}`}>
                          {lang === 'kn' ? 'ದಾಖಲೆ & ಪತ್ರ ಬರೆಯಿರಿ' : 'Draft Letters & Notices'}
                        </h3>
                        <p className={`text-slateMuted text-pretty ${lang === 'kn' ? 'text-[12.5px] sm:text-[13px] leading-[1.66]' : 'text-[12.5px] sm:text-xs leading-[1.6]'}`}>
                          {lang === 'kn'
                            ? '11 Wizards: BNSS 173 FIR, e-Jagriti, RTI, ಬಾಡಿಗೆ, ಚೆಕ್ 138, ಪೌತಿ ಖಾತಾ, ವಿಲ್ & POA.'
                            : '11 Wizards: BNSS 173 FIR, e-Jagriti, RTI, Rental, Sec. 138, Pauthi Khata, Will & POA.'}
                        </p>
                      </div>
                    </div>
                    <span className={`font-semibold text-slateMuted pt-2.5 border-t border-ivory/10 ${lang === 'kn' ? 'text-[12px] leading-[1.55]' : 'text-[11.5px] leading-snug'}`}>
                      PDF &amp; Word .DOCX
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => openTool('calculators')}
                    className="stitch-card home-hub-card h-full min-w-0 rounded-[20px] p-3.5 sm:p-5 text-left flex flex-col justify-between gap-3 tactile-press"
                  >
                    <div className="flex flex-col gap-3 min-w-0 flex-1">
                      <div className="w-11 h-11 rounded-2xl stitch-tint-tool flex items-center justify-center shrink-0">
                        <Calculator className="w-5 h-5" />
                      </div>
                      <div className="space-y-1.5 min-w-0 flex-1">
                        <h3 className={`font-bold text-ivory text-pretty ${lang === 'kn' ? 'text-[13.5px] sm:text-[15px] leading-[1.6]' : 'text-sm sm:text-[15px] leading-[1.4]'}`}>
                          {lang === 'kn' ? 'ಕಾನೂನು ಸಾಧನ & ಕ್ಯಾಲ್ಕುಲೇಟರ್' : 'Legal Tools & Calculators'}
                        </h3>
                        <p className={`text-slateMuted text-pretty ${lang === 'kn' ? 'text-[12.5px] sm:text-[13px] leading-[1.66]' : 'text-[12.5px] sm:text-xs leading-[1.6]'}`}>
                          {lang === 'kn'
                            ? '6 ಸಾಧನ + 5 ಕ್ಯಾಲ್ಕುಲೇಟರ್: BNS/BSA 2024, ನಕಲಿ ನೋಟೀಸ್, 31 ಜಿಲ್ಲೆ DLSA, ಸ್ಟ್ಯಾಂಪ್ ಡ್ಯೂಟಿ.'
                            : '6 Tools + 5 Calculators: BNS/BSA 2024, Fake Notice Check, 31-District DLSA, Stamp Duty.'}
                        </p>
                      </div>
                    </div>
                    <span className={`font-semibold text-slateMuted pt-2.5 border-t border-ivory/10 ${lang === 'kn' ? 'text-[12px] leading-[1.55]' : 'text-[11.5px] leading-snug'}`}>
                      {lang === 'kn' ? '11 ಆಫ್‌ಲೈನ್ ಸಾಧನಗಳು' : '11 Offline Utilities'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateTo('study')}
                    className="stitch-card home-hub-card h-full min-w-0 rounded-[20px] p-3.5 sm:p-5 text-left flex flex-col justify-between gap-3 tactile-press"
                  >
                    <div className="flex flex-col gap-3 min-w-0 flex-1">
                      <div className="w-11 h-11 rounded-2xl stitch-tint-study flex items-center justify-center shrink-0">
                        <GraduationCap className="w-5 h-5" />
                      </div>
                      <div className="space-y-1.5 min-w-0 flex-1">
                        <h3 className={`font-bold text-ivory text-pretty ${lang === 'kn' ? 'text-[13.5px] sm:text-[15px] leading-[1.6]' : 'text-sm sm:text-[15px] leading-[1.4]'}`}>
                          {lang === 'kn' ? 'ಕಿಟ್‌ಗಳು & ಅಧ್ಯಯನ ಕೇಂದ್ರ' : 'Citizen Kits & Study Hub'}
                        </h3>
                        <p className={`text-slateMuted text-pretty ${lang === 'kn' ? 'text-[12.5px] sm:text-[13px] leading-[1.66]' : 'text-[12.5px] sm:text-xs leading-[1.6]'}`}>
                          {lang === 'kn'
                            ? 'NI 138 ಟ್ರ್ಯಾಕರ್, WhatsApp BSA 63, 500 ಪದಕೋಶ, AIBE 50 MCQ, ವಾರದ ಗೈಡ್‌ಗಳು.'
                            : 'NI 138 Tracker, WhatsApp BSA 63, 500 Glossary, AIBE 50 MCQ, Weekly Guides.'}
                        </p>
                      </div>
                    </div>
                    <span className={`font-semibold text-emerald-300 pt-2.5 border-t border-ivory/10 ${lang === 'kn' ? 'text-[12px] leading-[1.55]' : 'text-[11.5px] leading-snug'}`}>
                      {lang === 'kn' ? 'ನಾಗರಿಕರು & ವಿದ್ಯಾರ್ಥಿಗಳು' : 'Citizens & Law Students'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateTo('vault')}
                    className="stitch-card home-hub-card h-full min-w-0 rounded-[20px] p-3.5 sm:p-5 text-left flex flex-col justify-between gap-3 tactile-press"
                  >
                    <div className="flex flex-col gap-3 min-w-0 flex-1">
                      <div className="w-11 h-11 rounded-2xl stitch-tint-vault flex items-center justify-center shrink-0">
                        <Lock className="w-5 h-5" />
                      </div>
                      <div className="space-y-1.5 min-w-0 flex-1">
                        <h3 className={`font-bold text-ivory text-pretty ${lang === 'kn' ? 'text-[13.5px] sm:text-[15px] leading-[1.6]' : 'text-sm sm:text-[15px] leading-[1.4]'}`}>
                          {lang === 'kn' ? 'ಖಾಸಗಿ ಕೇಸ್ ವಾಲ್ಟ್' : 'Private Case Vault'}
                        </h3>
                        <p className={`text-slateMuted text-pretty ${lang === 'kn' ? 'text-[12.5px] sm:text-[13px] leading-[1.66]' : 'text-[12.5px] sm:text-xs leading-[1.6]'}`}>
                          {lang === 'kn'
                            ? '.nyayavault — 100% AES-256 ಫೋನ್‌ನಲ್ಲೇ, .ics ಡೆಡ್‌ಲೈನ್, ಟೈಮ್‌ಲೈನ್ & ವಕೀಲರ PDF.'
                            : '.nyayavault — 100% AES-256 on-device, .ics alerts, Timeline & Advocate PDF.'}
                        </p>
                      </div>
                    </div>
                    <span className={`font-semibold text-slateMuted pt-2.5 border-t border-ivory/10 ${lang === 'kn' ? 'text-[12px] leading-[1.55]' : 'text-[11.5px] leading-snug'}`}>
                      {lang === 'kn' ? 'AES-256 ಆಫ್‌ಲೈನ್' : 'AES-256 On-Device'}
                    </span>
                  </button>
                </div>

                <div className="stitch-card home-pass rounded-[20px] px-4 sm:px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3.5 min-w-0">
                  <div className="flex flex-col items-start gap-2 min-w-0 flex-1">
                    <span className="home-gold-badge inline-flex items-center px-3 py-1 text-[12px] font-bold shrink-0">
                      {lang === 'kn' ? '₹0 ಉಚಿತ ಸಾಧನಗಳು' : '₹0 Free Tools'}
                    </span>
                    <p className={`text-ivory text-pretty max-w-prose ${lang === 'kn' ? 'text-[13px] sm:text-[14px] leading-[1.68]' : 'text-[13px] sm:text-sm leading-[1.6]'}`}>
                      {lang === 'kn'
                        ? 'ವಾಟರ್‌ಮಾರ್ಕ್ ಇಲ್ಲದ ಕೋರ್ಟ್-ರೆಡಿ ಅರ್ಜಿ ಕರಡುಗಳು, ಸಂಪೂರ್ಣ PDF ವರದಿಗಳು ಮತ್ತು BSA Sec. 63 Court Binder — ₹99/ವರ್ಷ, ಒಮ್ಮೆ ಮಾತ್ರ ಪಾವತಿ.'
                        : 'Watermark-free court-ready drafts, full PDF reports, and a BSA Sec. 63 Court Binder — ₹99/year, one-time payment.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={openProPass}
                    className="btn-gold-luxury w-full sm:w-auto px-4 py-2.5 rounded-full text-[13px] font-bold inline-flex items-center justify-center gap-1.5 shrink-0"
                  >
                    {hasProPass ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {lang === 'kn' ? 'Pro ಸಕ್ರಿಯ ✓ • ಬೇರೆ ಡಿವೈಸ್ ಲಿಂಕ್' : 'Pro Active ✓ • Share Pass'}
                      </>
                    ) : (
                      <>
                        <CreditCard className="w-3.5 h-3.5" />
                        {lang === 'kn' ? '₹99 Pro ಪಾಸ್ ಪಡೆಯಿರಿ' : 'Get the ₹99 Pro Pass'}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </section>

              <CollapsibleSection
                id="home-situations-daily"
                lang={lang}
                fullScreenOnOpen
                backToHome
                icon={<BookOpen className="w-4 h-4 text-gold-300" />}
                title={lang === 'kn' ? 'ತ್ವರಿತ ಕಾನೂನು ಪರಿಸ್ಥಿತಿಗಳು & ಇಂದಿನ ಕಾನೂನು' : 'Quick Legal Situations & Daily Legal Fact'}
                subtitle={lang === 'kn' ? 'FIR, ಸೈಬರ್ ವಂಚನೆ, ಗ್ರಾಹಕ ದೂರು, RTI ಮತ್ತು ದಿನದ ಕಾನೂನು ಅರಿವು ನೋಡಲು ಟ್ಯಾಪ್ ಮಾಡಿ.' : 'Tap to view FIR, Cyber Scam, Consumer, RTI quick cards and Daily Legal Fact.'}
                badge={lang === 'kn' ? 'ದಿನದ ಅರಿವು' : 'Daily Tip'}
              >
                <div className="space-y-6">
                  <section className="space-y-4">
                <div className="gold-divider" />
                <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 min-w-0">
                    <h3 className="text-base sm:text-lg font-bold text-gold-300 leading-snug">
                      {lang === 'kn'
                        ? 'ನಿಮ್ಮ ಪರಿಸ್ಥಿತಿಗೆ ತಕ್ಕಂತೆ ಇಲ್ಲಿಂದ ಆರಂಭಿಸಿ'
                        : 'Start Here Based on Your Situation'}
                    </h3>
                    <span className="text-xs text-slateMuted hidden sm:inline">
                      {lang === 'kn'
                        ? '• ನೇರವಾಗಿ ಸಂಬಂಧಿತ ಸಾಧನ ಅಥವಾ ಅರ್ಜಿಗೆ ತೆರಳಿ'
                        : '• Open the matching tool or wizard directly'}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigateTo('study')}
                    className="min-h-[44px] px-2.5 py-1.5 rounded-xl text-xs font-semibold text-gold-300 hover:bg-navy-900/70 hover:underline inline-flex items-center gap-1.5 tactile-press"
                  >
                    <BookOpen className="w-3.5 h-3.5 shrink-0" />
                    {lang === 'kn' ? `${GLOSSARY_TOTAL_COUNT} ಪದಗಳ ಶಬ್ದಕೋಶ` : `${GLOSSARY_TOTAL_COUNT}-Term Glossary`}
                  </button>
                </div>

                <div className="home-petal-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 items-stretch">
                  {citizenSituations.map((card) => {
                    const Icon = card.icon;
                    return (
                      <button
                        key={card.id}
                        type="button"
                        onClick={card.onClick}
                        className="group petal-card home-petal p-4 sm:p-5 min-h-[148px] min-w-0 text-left flex flex-col justify-between gap-3.5 h-full tactile-press"
                      >
                        <div className="space-y-2.5 min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <div className={`w-10 h-10 rounded-2xl border flex items-center justify-center shrink-0 ${card.accent}`}>
                              <Icon className="w-4 h-4" />
                            </div>
                            <span className="home-gold-badge text-[11px] font-serifLegal font-semibold tracking-[0.14em] px-2 py-0.5">
                              {card.num}
                            </span>
                          </div>
                          <h4 className={`font-bold text-ivory text-pretty break-words ${lang === 'kn' ? 'text-[15px] leading-[1.62]' : 'text-[14.5px] sm:text-sm leading-[1.4]'}`}>
                            {lang === 'kn' ? card.titleKn : card.titleEn}
                          </h4>
                          <p className={`text-slateMuted text-pretty break-words ${lang === 'kn' ? 'text-[13px] leading-[1.68]' : 'text-[13px] sm:text-xs leading-[1.62]'}`}>
                            {lang === 'kn' ? card.descKn : card.descEn}
                          </p>
                        </div>
                        <span className={`inline-flex items-center gap-1.5 font-bold text-[#B8860B] group-hover:translate-x-0.5 transition duration-200 pt-1 ${lang === 'kn' ? 'text-[13px] leading-[1.55]' : 'text-[13px] sm:text-xs leading-snug'}`}>
                          {lang === 'kn' ? card.ctaKn : card.ctaEn}
                          <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>
              {/* Daily Legal Fact ('ಇಂದಿನ ಕಾನೂನು') */}
              <DailyLegalFactCard lang={lang} onOpenTarget={handleDailyFactAction} />
                </div>
              </CollapsibleSection>

              {/* Preventive Family Legal Health Checkup (Collapsed by default) */}
              <LegalHealthCheckPanel
                lang={lang}
                onOpenWizard={openWizard}
                onOpenTool={openTool}
                onOpenKit={openKit}
                onOpenVault={() => navigateTo('vault')}
              />

              {/* WhatsApp Kannada Rights Card Studio (Collapsed by default) */}
              <RightsCardStudioPanel lang={lang} />

                            <CollapsibleSection
                id="home-full-directory"
                lang={lang}
                              fullScreenOnOpen
                              backToHome
                icon={<Wrench className="w-4 h-4 text-gold-300" />}
                title={lang === 'kn' ? 'ಎಲ್ಲಾ 17+ ಸಾಧನಗಳು, ದಾಖಲೆ ಪಟ್ಟಿ & ಭರವಸೆಗಳು' : 'Explore All 17+ Tools, Wizards & Guarantees'}
                subtitle={lang === 'kn' ? '6 ಉಚಿತ ಕಾನೂನು ಸಾಧನಗಳು, 11 ದಾಖಲೆ Wizards ಮತ್ತು 5 ಮೂಲಭೂತ ಪ್ರಶ್ನೆಗಳನ್ನು ನೋಡಲು ಟ್ಯಾಪ್ ಮಾಡಿ.' : 'Tap to expand the full directory of 6 tools, 11 document wizards, and platform guarantees.'}
                badge={lang === 'kn' ? '17+ ಮಾಡ್ಯೂಲ್' : '17+ Modules'}
              >
                <div className="space-y-6">
{/* Institutional Trust Guarantees Bar */}
              <section
                aria-label={lang === 'kn' ? 'ನಂಬಿಕೆಯ ಮಾನದಂಡಗಳು' : 'Institutional Guarantees'}
                className="surface-panel px-5 py-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {trustPillars.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.titleEn} className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gold-500/15 border border-gold-500/25 flex items-center justify-center shrink-0 mt-0.5">
                          <Icon className="w-4 h-4 text-gold-300" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-xs sm:text-sm font-semibold text-ivory leading-snug">
                            {lang === 'kn' ? item.titleKn : item.titleEn}
                          </h3>
                          <p className="text-[11px] text-slateMuted mt-0.5 leading-relaxed">
                            {lang === 'kn' ? item.subKn : item.subEn}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Complete Module Directory */}
              <section className="grid md:grid-cols-2 gap-5 sm:gap-6">
                <div className="surface-panel p-4 sm:p-6 flex flex-col justify-between space-y-4 h-full">
                  <h3 className="flex items-center gap-2 text-gold-300 font-bold text-base">
                    <Wrench className="w-4 h-4 shrink-0" />
                    {lang === 'kn' ? '6 ಉಚಿತ ಕಾನೂನು ಸಾಧನಗಳು & ಕ್ಯಾಲ್ಕುಲೇಟರ್‌ಗಳು' : '6 Free Legal Tools & Calculators'}
                  </h3>
                  <ul className="space-y-2 text-sm flex-1">
                    {PHASE1_MODULES.tools.map((t, idx) => (
                      <li key={t.id}>
                        <button
                          type="button"
                          onClick={() => openTool(t.id as ToolId)}
                          className="w-full min-h-[44px] flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-navy-950/70 hover:bg-navy-800 border border-gold-500/15 hover:border-gold-400/45 text-left tactile-press"
                        >
                          <span className="min-w-0 flex-1 text-[13px] sm:text-sm text-ivory/90 leading-snug break-words">
                            <strong className="text-gold-400 mr-2 font-semibold">0{idx + 1}</strong>
                            {lang === 'kn' ? t.kn : t.en}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5 text-gold-400/80 shrink-0" />
                        </button>
                      </li>
                    ))}
                    <li>
                      <button
                        type="button"
                        onClick={() => openTool('calculators')}
                        className="w-full min-h-[44px] flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-gold-500/10 hover:bg-navy-800 border border-gold-500/30 hover:border-gold-400/60 text-left tactile-press"
                      >
                        <span className="min-w-0 flex-1 text-[13px] sm:text-sm text-gold-200 font-semibold leading-snug break-words">
                          <strong className="text-gold-400 mr-2 font-semibold">06</strong>
                          {lang === 'kn'
                            ? '5 ಪ್ರಾಯೋಗಿಕ ಕ್ಯಾಲ್ಕುಲೇಟರ್‌ಗಳು (ಸ್ಟ್ಯಾಂಪ್ ಡ್ಯೂಟಿ, ಗ್ರ್ಯಾಚುಟಿ, ಬಡ್ಡಿ)'
                            : '5 Practical Legal Calculators (Stamp Duty, Gratuity, Interest)'}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                      </button>
                    </li>
                  </ul>
                </div>

                <div className="surface-panel p-4 sm:p-6 flex flex-col justify-between space-y-4 h-full">
                  <h3 className="flex items-center gap-2 text-gold-300 font-bold text-base">
                    <FileText className="w-4 h-4 shrink-0" />
                    {lang === 'kn' ? '11 ದಾಖಲೆ Wizards & ಖಾಸಗಿ ವಾಲ್ಟ್' : '11 Document Wizards & Private Vault'}
                  </h3>
                  <ul className="space-y-2 text-sm flex-1">
                    {PHASE1_MODULES.wizards.map((w, idx) => (
                      <li key={w.id}>
                        <button
                          type="button"
                          onClick={() => openWizard(w.id as WizardId)}
                          className="w-full min-h-[44px] flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-navy-950/70 hover:bg-navy-800 border border-gold-500/15 hover:border-gold-400/45 text-left tactile-press"
                        >
                          <span className="min-w-0 flex-1 text-[13px] sm:text-sm text-ivory/90 leading-snug break-words">
                            <strong className="text-gold-400 mr-2 font-semibold">0{idx + 1}</strong>
                            {lang === 'kn' ? w.kn : w.en}
                          </span>
                          <span className="text-[10.5px] px-2 py-0.5 rounded bg-gold-500/15 text-gold-300 font-semibold shrink-0">
                            PDF / DOCX
                          </span>
                        </button>
                      </li>
                    ))}
                    <li className="grid sm:grid-cols-2 gap-2 pt-0.5">
                      {PHASE4C_WIZARDS.map((w, idx) => (
                        <button
                          key={w.id}
                          type="button"
                          onClick={() => openWizard(w.id)}
                          className="w-full min-h-[44px] flex items-center justify-between gap-1.5 px-3 py-2 rounded-xl bg-navy-950/70 hover:bg-navy-800 border border-gold-500/15 hover:border-gold-400/45 text-left tactile-press"
                        >
                          <span className="min-w-0 flex-1 text-[12.5px] sm:text-xs text-ivory/90 truncate">
                            <strong className="text-gold-400 mr-1.5 font-semibold">0{idx + 4}</strong>
                            {lang === 'kn' ? w.kn : w.en}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5 text-gold-400/75 shrink-0" />
                        </button>
                      ))}
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => navigateTo('vault')}
                        className="w-full min-h-[44px] flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-emerald-950/45 hover:bg-emerald-900/50 border border-emerald-500/30 tactile-press"
                      >
                        <span className="min-w-0 flex-1 inline-flex items-center gap-2 text-[13px] sm:text-sm text-emerald-100">
                          <Lock className="w-4 h-4 text-emerald-400 shrink-0" />
                          .nyayavault + Advocate Handoff PDF
                        </span>
                        <span className="text-[10.5px] px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-200 font-semibold shrink-0">
                          AES-256
                        </span>
                      </button>
                    </li>
                  </ul>
                </div>
              </section>
              {/* 5 Guiding Questions */}
              <section className="space-y-4">
                <div className="gold-divider" />
                <h3 className="text-base font-semibold text-gold-300 pt-1">
                  {lang === 'kn' ? 'ನಮ್ಮ ಪ್ರತಿ ಸಾಧನದ 5 ಮೂಲಭೂತ ಪ್ರಶ್ನೆಗಳು' : 'The 5 Questions Guiding Every Module'}
                </h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
                  {FIVE_QUESTIONS.map((q) => (
                    <div key={q.id} className="surface-card p-4 flex flex-col justify-between space-y-2 h-full">
                      <span className="text-xs font-semibold text-gold-500">0{q.id}</span>
                      <p className="text-xs sm:text-sm text-ivory/85 leading-relaxed">
                        {lang === 'kn' ? q.kn : q.en}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
                </div>
              </CollapsibleSection>
            </>
          )}
        </div>
      </main>

      {/* Clean Institutional Footer with nyayadevate@gmail.com */}
      <footer className="no-print bg-navy-900/90 border-t border-gold-500/20 px-4 sm:px-6 py-8 pb-24 lg:pb-9 text-xs text-slateMuted">
        <div className="max-w-6xl mx-auto space-y-5">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
            <button
              type="button"
              onClick={openOfficialSealLightbox}
              aria-label={lang === 'kn' ? 'ಅಧಿಕೃತ ಮುದ್ರೆ ದೊಡ್ಡದಾಗಿ ನೋಡಿ' : 'Zoom official seal'}
              className="group rounded-full cursor-zoom-in shrink-0"
            >
              <img
                src={BRAND_ASSETS.officialSeal}
                alt={alts.officialSeal}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover bg-black border border-gold-500/50 group-hover:scale-105 group-hover:border-gold-300 transition duration-300"
              />
            </button>

            <div className="space-y-3 text-center sm:text-left flex-1">
              <div className="flex flex-wrap items-center justify-center sm:justify-between gap-3">
                <p className="text-sm font-semibold text-gold-300">
                  {BRAND.knName} • {BRAND.enName}
                </p>
                <div className="flex flex-wrap justify-center gap-4 text-gold-300">
                  <button type="button" onClick={() => navigateTo('study')} className="hover:underline">
                    {lang === 'kn' ? 'ಅಧ್ಯಯನ ಕೇಂದ್ರ' : 'Study Hub'}
                  </button>
                  <button type="button" onClick={() => navigateTo('study')} className="hover:underline">
                    {lang === 'kn' ? 'ಕಾನೂನು ಶಬ್ದಕೋಶ' : 'Glossary'}
                  </button>
                  <button type="button" onClick={() => navigateTo('legal')} className="hover:underline">
                    {lang === 'kn' ? 'ಗೌಪ್ಯತೆ (DPDP) & ನಿಯಮಗಳು' : 'Privacy, Terms, Refund & Contact'}
                  </button>
                  <button type="button" onClick={() => setHelplineOpen(true)} className="hover:underline">
                    {lang === 'kn' ? 'ತುರ್ತು ಸಂಖ್ಯೆಗಳು' : 'Helplines'}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 text-ivory/85">
                <span className="inline-flex items-center gap-1.5 text-slateMuted">
                  <Mail className="w-3.5 h-3.5 text-gold-400" />
                  {lang === 'kn' ? 'ದೋಷ ವರದಿ / ಪ್ರತಿಕ್ರಿಯೆ:' : 'Issues / Corrections:'}
                </span>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-gold-300 font-semibold hover:underline"
                >
                  {CONTACT_EMAIL}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-navy-800 border border-gold-500/25 text-[11px] text-gold-200 hover:bg-navy-700 transition"
                >
                  {emailCopied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  {emailCopied ? (lang === 'kn' ? 'ಕಾಪಿ ಆಯಿತು' : 'Copied') : lang === 'kn' ? 'ಕಾಪಿ' : 'Copy'}
                </button>
              </div>

              <p className="text-gold-200/85 leading-relaxed">
                {lang === 'kn' ? BRAND.disclaimerKn : BRAND.disclaimerEn}
              </p>
            </div>
          </div>

          <div className="gold-divider opacity-40" />

          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slateMuted/85">
            <span>
              © {new Date().getFullYear()} {BRAND.knName} ({BRAND.enName}) • Privacy-First Indian Legal Utility Hub
            </span>
            <span className="inline-flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="text-gold-400 font-semibold">{lang === 'kn' ? 'ತುರ್ತು:' : 'Emergency:'}</span>
              {EMERGENCY_HELPLINES.map((h) => (
                <span key={h.code}>
                  <strong className="text-ivory/90">{h.code}</strong>
                </span>
              ))}
            </span>
          </div>
        </div>
      </footer>

      <EmergencySosSheet open={helplineOpen} lang={lang} onClose={() => setHelplineOpen(false)} />

      <FloatingNavDock
        lang={lang}
      />
      <MobileBottomNav lang={lang} activeTab={tab} onSelectTab={navigateTo} />
      <BrandLightbox item={lightboxItem} lang={lang} onClose={() => setLightboxItem(null)} />
      <StatutoryExcerptModal entryId={statutoryModalId} lang={lang} onClose={backFromStatutory} />
      {proPassView === 'open' && <ProPassView lang={lang} onBack={backFromProPass} />}
      {proPassToast && (
        <div
          role="status"
          aria-live="polite"
          className={`no-print fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-[10050] max-w-[calc(100vw-2rem)] rounded-2xl border px-4 py-3 shadow-2xl flex items-center gap-2.5 text-xs sm:text-sm font-bold ${
            proPassToast.kind === 'success'
              ? 'bg-emerald-950/95 border-emerald-400/60 text-emerald-100'
              : 'bg-rose-950/95 border-rose-400/60 text-rose-100'
          }`}
        >
          {proPassToast.kind === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />}
          <span className="min-w-0 break-words">
            {lang === 'kn' ? proPassToast.kn : proPassToast.en}
          </span>
          <button
            type="button"
            onClick={() => setProPassToast(null)}
            aria-label={lang === 'kn' ? 'ಸೂಚನೆ ಮುಚ್ಚಿ' : 'Dismiss notification'}
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full hover:bg-white/10"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
    </CollapsibleSectionProvider>
  );
}