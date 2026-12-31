import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import {
  DEFAULT_LANG,
  isLang,
  translate,
  type Lang,
  type TKey,
  type TranslationVars,
} from "@/data/translations";
import { STORAGE_KEYS, readStorage, writeStorage } from "@/utils/safeStorage";

interface PreferencesValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  highContrast: boolean;
  setHighContrast: (enabled: boolean) => void;
  t: (key: TKey, vars?: TranslationVars) => string;
}

// The default keeps pages rendered outside the provider (such as the root error screen) working.
const PreferencesContext = createContext<PreferencesValue>({
  lang: DEFAULT_LANG,
  setLang: () => {},
  highContrast: false,
  setHighContrast: () => {},
  t: (key, vars) => translate(DEFAULT_LANG, key, vars),
});

export function PreferencesProvider({ children }: { children: ReactNode }) {
  // Server and first client render use the defaults; saved choices apply right after hydration.
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);
  const [highContrast, setHighContrastState] = useState(false);

  useEffect(() => {
    const storedLang = readStorage(STORAGE_KEYS.lang);
    if (isLang(storedLang)) setLangState(storedLang);
    if (readStorage(STORAGE_KEYS.highContrast) === "1") setHighContrastState(true);
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined") document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("hc", highContrast);
    }
  }, [highContrast]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    writeStorage(STORAGE_KEYS.lang, next);
  }, []);

  const setHighContrast = useCallback((enabled: boolean) => {
    setHighContrastState(enabled);
    writeStorage(STORAGE_KEYS.highContrast, enabled ? "1" : "0");
  }, []);

  const value = useMemo<PreferencesValue>(
    () => ({
      lang,
      setLang,
      highContrast,
      setHighContrast,
      t: (key, vars) => translate(lang, key, vars),
    }),
    [lang, setLang, highContrast, setHighContrast],
  );

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}

export function useI18n(): PreferencesValue {
  return useContext(PreferencesContext);
}
