// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
// Local-only progress store. Everything (language, XP, bookmarks, notes,
// heatmap marks, SOC 100 checks, quiz best scores) lives in AsyncStorage on
// this device. No account, no network, no tracking — ever.
import React, {createContext, useCallback, useContext, useEffect, useMemo, useState} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type {Lang} from './theme';

export type ProgressState = {
  lang: Lang;
  xp: number;
  completedLessons: string[];
  bookmarks: string[];
  notes: Record<string, string>;
  heatmapLearned: string[];
  soc100Done: number[];
  quizBest: number; // best quiz score in percent
  healthScore: number | null;
  simulatorBest: number | null;
};

const DEFAULTS: ProgressState = {
  lang: 'fa',
  xp: 0,
  completedLessons: [],
  bookmarks: [],
  notes: {},
  heatmapLearned: [],
  soc100Done: [],
  quizBest: 0,
  healthScore: null,
  simulatorBest: null,
};

const KEY = '@soc-sentinel/progress/v2';

type Store = ProgressState & {
  ready: boolean;
  setLang: (l: Lang) => void;
  addXp: (n: number) => void;
  toggleLesson: (id: string) => void;
  toggleBookmark: (id: string) => void;
  setNote: (id: string, text: string) => void;
  toggleHeatmap: (id: string) => void;
  toggleSoc100: (n: number) => void;
  setQuizBest: (pct: number) => void;
  setHealthScore: (n: number) => void;
  setSimulatorBest: (n: number) => void;
  resetAll: () => void;
};

const Ctx = createContext<Store | null>(null);

function toggle(list: string[], id: string): string[] {
  return list.includes(id) ? list.filter(x => x !== id) : [...list, id];
}

export function ProgressProvider({children}: {children: React.ReactNode}) {
  const [state, setState] = useState<ProgressState>(DEFAULTS);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then(raw => {
        if (raw) {
          try {
            setState({...DEFAULTS, ...(JSON.parse(raw) as Partial<ProgressState>)});
          } catch {
            // Corrupt storage: start clean rather than crash.
          }
        }
      })
      .finally(() => setReady(true));
  }, []);

  useEffect(() => {
    if (ready) {
      AsyncStorage.setItem(KEY, JSON.stringify(state)).catch(() => undefined);
    }
  }, [state, ready]);

  const patch = useCallback((p: Partial<ProgressState>) => setState(s => ({...s, ...p})), []);

  const value = useMemo<Store>(
    () => ({
      ...state,
      ready,
      setLang: l => patch({lang: l}),
      addXp: n => setState(s => ({...s, xp: s.xp + n})),
      toggleLesson: id => setState(s => ({...s, completedLessons: toggle(s.completedLessons, id)})),
      toggleBookmark: id => setState(s => ({...s, bookmarks: toggle(s.bookmarks, id)})),
      setNote: (id, text) => setState(s => ({...s, notes: {...s.notes, [id]: text}})),
      toggleHeatmap: id => setState(s => ({...s, heatmapLearned: toggle(s.heatmapLearned, id)})),
      toggleSoc100: n =>
        setState(s => ({
          ...s,
          soc100Done: s.soc100Done.includes(n) ? s.soc100Done.filter(x => x !== n) : [...s.soc100Done, n],
        })),
      setQuizBest: pct => setState(s => ({...s, quizBest: Math.max(s.quizBest, pct)})),
      setHealthScore: n => patch({healthScore: n}),
      setSimulatorBest: n => setState(s => ({...s, simulatorBest: s.simulatorBest === null ? n : Math.max(s.simulatorBest, n)})),
      resetAll: () => setState({...DEFAULTS, lang: state.lang}),
    }),
    [state, ready, patch],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useProgress(): Store {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider');
  return ctx;
}

export function levelFor(xp: number): string {
  if (xp < 100) return 'Tier 1';
  if (xp < 300) return 'Tier 2';
  if (xp < 700) return 'Tier 3';
  return 'Lead';
}
