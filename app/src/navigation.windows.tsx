// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
// Windows navigation: a small self-contained tab + stack navigator.
//
// WHY THIS FILE EXISTS (v2.1.0 blank-screen fix): the shared navigation
// (navigation.tsx) uses @react-navigation/stack, which depends on
// react-native-gesture-handler, and App.tsx wrapped the app in
// GestureHandlerRootView + SafeAreaProvider. Neither gesture-handler nor
// safe-area-context ships a Windows native implementation in this project
// (no windows/ folder, nothing autolinked), so on Windows the JS tree
// failed to render and the owner/CI saw a blank white window even though
// the exe launched. Metro resolves this .windows.tsx variant on Windows,
// so Windows gets plain Views + Pressables only — no native modules beyond
// AsyncStorage. Android keeps React Navigation (navigation.tsx).
import React, {useCallback, useMemo, useState} from 'react';
import {Pressable, StyleSheet, View} from 'react-native';
import {palette, spacing} from './theme';
import {t} from './i18n';
import {useProgress} from './store';
import type {CollectionId} from './collections';
import {Txt} from './components/ui';
import HomeScreen from './screens/HomeScreen';
import LearnScreen from './screens/LearnScreen';
import AcademyScreen from './screens/AcademyScreen';
import PracticeScreen from './screens/PracticeScreen';
import SettingsScreen from './screens/SettingsScreen';
import CollectionScreen from './screens/CollectionScreen';
import DetailScreen from './screens/DetailScreen';
import MitreScreen from './screens/MitreScreen';
import QuizScreen from './screens/QuizScreen';
import SimulatorScreen from './screens/SimulatorScreen';
import HeatmapScreen from './screens/HeatmapScreen';
import FlashcardsScreen from './screens/FlashcardsScreen';
import HealthScreen from './screens/HealthScreen';
import SearchScreen from './screens/SearchScreen';

export type RootStackParamList = {
  Tabs: undefined;
  Collection: {collectionId: CollectionId};
  Detail: {collectionId: CollectionId; index: number};
  Mitre: undefined;
  Quiz: undefined;
  Simulator: undefined;
  Heatmap: undefined;
  Flashcards: undefined;
  Health: undefined;
  Search: {query: string};
};

export type TabParamList = {
  Home: undefined;
  Learn: undefined;
  Academy: undefined;
  Practice: undefined;
  Settings: undefined;
};

type TabName = keyof TabParamList;
type StackName = Exclude<keyof RootStackParamList, 'Tabs'>;
type Route = {name: StackName; params?: Record<string, unknown>; title?: string};

const TABS: {name: TabName; labelKey: string; component: React.ComponentType<never>}[] = [
  {name: 'Home', labelKey: 'home', component: HomeScreen as React.ComponentType<never>},
  {name: 'Learn', labelKey: 'learn', component: LearnScreen as React.ComponentType<never>},
  {name: 'Academy', labelKey: 'academy', component: AcademyScreen as React.ComponentType<never>},
  {name: 'Practice', labelKey: 'practice', component: PracticeScreen as React.ComponentType<never>},
  {name: 'Settings', labelKey: 'settings', component: SettingsScreen as React.ComponentType<never>},
];

const STACK_SCREENS: Record<StackName, React.ComponentType<never>> = {
  Collection: CollectionScreen as React.ComponentType<never>,
  Detail: DetailScreen as React.ComponentType<never>,
  Mitre: MitreScreen as React.ComponentType<never>,
  Quiz: QuizScreen as React.ComponentType<never>,
  Simulator: SimulatorScreen as React.ComponentType<never>,
  Heatmap: HeatmapScreen as React.ComponentType<never>,
  Flashcards: FlashcardsScreen as React.ComponentType<never>,
  Health: HealthScreen as React.ComponentType<never>,
  Search: SearchScreen as React.ComponentType<never>,
};

const STACK_TITLES: Record<StackName, string> = {
  Collection: 'learn',
  Detail: 'learn',
  Mitre: 'mitre',
  Quiz: 'quiz',
  Simulator: 'simulator',
  Heatmap: 'heatmap',
  Flashcards: 'flashcards',
  Health: 'health',
  Search: 'search',
};

export default function Navigation() {
  const {lang} = useProgress();
  const [tab, setTab] = useState<TabName>('Home');
  const [stack, setStack] = useState<Route[]>([]);

  const navigate = useCallback((name: string, params?: Record<string, unknown>) => {
    if (TABS.some(tabDef => tabDef.name === name)) {
      setTab(name as TabName);
      setStack([]);
      return;
    }
    setStack(prev => [...prev, {name: name as StackName, params}]);
  }, []);

  const goBack = useCallback(() => setStack(prev => prev.slice(0, -1)), []);

  const setOptions = useCallback((options: {title?: string}) => {
    setStack(prev => {
      if (prev.length === 0 || !options.title) {
        return prev;
      }
      const next = [...prev];
      next[next.length - 1] = {...next[next.length - 1], title: options.title};
      return next;
    });
  }, []);

  const navigation = useMemo(
    () => ({navigate, goBack, setOptions, canGoBack: () => stack.length > 0}),
    [navigate, goBack, setOptions, stack.length],
  );

  const top = stack[stack.length - 1];
  const ActiveTab = TABS.find(tabDef => tabDef.name === tab)?.component ?? HomeScreen;
  const ActiveStack = top ? STACK_SCREENS[top.name] : null;
  const headerTitle = top ? (top.title ?? (top.name === 'Mitre' ? 'MITRE ATT&CK v19' : t(STACK_TITLES[top.name], lang))) : '';

  return (
    <View style={styles.root}>
      {top && ActiveStack ? (
        <>
          <View style={styles.header}>
            <Pressable
              onPress={goBack}
              accessibilityRole="button"
              accessibilityLabel={lang === 'fa' ? 'بازگشت' : 'Back'}
              style={({pressed}) => [styles.backButton, {opacity: pressed ? 0.7 : 1}]}>
              <Txt variant="h2" weight="bold" color={palette.accent} align="center">
                {lang === 'fa' ? '›' : '‹'}
              </Txt>
            </Pressable>
            <Txt variant="h2" weight="bold" numberOfLines={1} style={styles.headerTitle}>
              {headerTitle}
            </Txt>
          </View>
          <View style={styles.body}>
            {React.createElement(ActiveStack as React.ComponentType<Record<string, unknown>>, {
              navigation,
              route: {name: top.name, params: top.params ?? {}},
            })}
          </View>
        </>
      ) : (
        <>
          <View style={styles.body}>
            {React.createElement(ActiveTab as React.ComponentType<Record<string, unknown>>, {
              navigation,
              route: {name: tab, params: {}},
            })}
          </View>
          <View style={styles.tabBar}>
            {TABS.map(tabDef => {
              const focused = tabDef.name === tab;
              return (
                <Pressable
                  key={tabDef.name}
                  onPress={() => {
                    setTab(tabDef.name);
                    setStack([]);
                  }}
                  accessibilityRole="tab"
                  accessibilityState={{selected: focused}}
                  accessibilityLabel={t(tabDef.labelKey, lang)}
                  style={({pressed}) => [styles.tab, {opacity: pressed ? 0.7 : 1}]}>
                  <View style={[styles.tabDot, {backgroundColor: focused ? palette.accent : 'transparent'}]} />
                  <Txt variant="caption" weight={focused ? 'bold' : 'regular'} color={focused ? palette.text : palette.muted} align="center">
                    {t(tabDef.labelKey, lang)}
                  </Txt>
                </Pressable>
              );
            })}
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {flex: 1, backgroundColor: palette.bg},
  body: {flex: 1},
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: palette.bg,
    borderBottomColor: palette.borderSoft,
    borderBottomWidth: 1,
    minHeight: 56,
  },
  backButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: palette.surface,
    borderColor: palette.borderSoft,
    borderWidth: 1,
  },
  headerTitle: {flex: 1},
  tabBar: {
    flexDirection: 'row',
    backgroundColor: palette.surface,
    borderTopColor: palette.borderSoft,
    borderTopWidth: 1,
    minHeight: 62,
    paddingBottom: 8,
    paddingTop: 6,
  },
  tab: {flex: 1, alignItems: 'center', justifyContent: 'center', gap: 3, minHeight: 44},
  tabDot: {width: 18, height: 3, borderRadius: 2},
});
