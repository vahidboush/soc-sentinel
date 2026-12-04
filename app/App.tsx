// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
// App entry: validates bundled data on startup, then mounts the providers +
// navigation. Offline-first — no network calls anywhere.
import React, {useEffect, useState} from 'react';
import {I18nManager, StatusBar, View} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {validateData} from './src/data';
import {ProgressProvider, useProgress} from './src/store';
import {palette} from './src/theme';
import {shared, Txt} from './src/components/ui';
import Navigation from './src/navigation';

function Shell() {
  const {lang, ready} = useProgress();

  useEffect(() => {
    // RTL follows the language. I18nManager needs a reload to flip layout
    // direction at the native level; the app also sets `direction` on every
    // screen root, so text and flex layout are correct without a restart.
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
        <Txt variant="h2" weight="bold" color={palette.red}>
          SOC Sentinel
        </Txt>
        <Txt variant="body" color={palette.textSoft} align="center">
          {error}
        </Txt>
      </View>
    );
  }

  return (
    <GestureHandlerRootView style={shared.flex1}>
      <SafeAreaProvider>
        <ProgressProvider>
          <Shell />
        </ProgressProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
