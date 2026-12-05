// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
// Windows app entry. Metro resolves this .windows.tsx variant on Windows.
//
// WHY: App.tsx wraps the tree in GestureHandlerRootView
// (react-native-gesture-handler) + SafeAreaProvider
// (react-native-safe-area-context). Neither library ships a Windows native
// implementation in this project, so on Windows the tree failed to render
// and showed a blank white window (v2.0.0/v2.0.1 CI screenshot). Windows
// therefore uses plain Views and the self-contained navigation in
// src/navigation.windows.tsx. Android keeps App.tsx unchanged.
// Offline-first — no network calls anywhere.
import React, {useEffect, useState} from 'react';
import {I18nManager, StatusBar, Text, View} from 'react-native';
import {validateData} from './src/data';
import {ProgressProvider, useProgress} from './src/store';
import {palette} from './src/theme';
import {Txt} from './src/components/ui';
import Navigation from './src/navigation.windows';

class ErrorBoundary extends React.Component<{children: React.ReactNode}, {error: string | null}> {
  state = {error: null as string | null};

  static getDerivedStateFromError(error: Error) {
    return {error: error.message};
  }

  render() {
    if (this.state.error) {
      return (
        <View style={{flex: 1, backgroundColor: palette.bg, justifyContent: 'center', alignItems: 'center', padding: 24}}>
          <Text style={{fontSize: 18, fontWeight: '700', color: palette.red}}>SOC Sentinel</Text>
          <Text style={{fontSize: 15, color: palette.textSoft, textAlign: 'center'}}>{this.state.error}</Text>
        </View>
      );
    }
    return this.props.children;
  }
}

function Shell() {
  const {lang, ready} = useProgress();

  useEffect(() => {
    I18nManager.allowRTL(true);
  }, []);

  if (!ready) {
    return (
      <View style={{flex: 1, backgroundColor: palette.bg, justifyContent: 'center', alignItems: 'center'}}>
        <Txt variant="h2" weight="bold" color={palette.accent}>
          SOC Sentinel
        </Txt>
      </View>
    );
  }

  return (
    <View style={{flex: 1, direction: lang === 'fa' ? 'rtl' : 'ltr', backgroundColor: palette.bg}}>
      <StatusBar barStyle="light-content" backgroundColor={palette.bg} />
      <Navigation />
    </View>
  );
}

export default function App() {
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      validateData();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Data validation failed');
    }
  }, []);

  if (error) {
    return (
      <View style={{flex: 1, backgroundColor: palette.bg, justifyContent: 'center', alignItems: 'center', padding: 24}}>
        <Text style={{fontSize: 18, fontWeight: '700', color: palette.red}}>SOC Sentinel</Text>
        <Text style={{fontSize: 15, color: palette.textSoft, textAlign: 'center'}}>{error}</Text>
      </View>
    );
  }

  return (
    <View style={{flex: 1, backgroundColor: palette.bg}}>
      <ErrorBoundary>
        <ProgressProvider>
          <Shell />
        </ProgressProvider>
      </ErrorBoundary>
    </View>
  );
}
