// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
// Navigation: bottom tabs (Home / Learn / Academy / Practice / Settings) +
// a stack for collections, details and the interactive screens. Labels are
// text-only with an active indicator — no icon font, nothing to fail to load.
// NOTE: the stack is the JS navigator (@react-navigation/stack), NOT
// native-stack — native-stack requires react-native-screens, whose Windows
// project is old-architecture only and cannot build with RNW 0.85 new arch
// (see app/scripts/prune-screens.js). The JS stack falls back to plain
// Views when screens is absent, which is what we want on Windows.
import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {StyleSheet, View} from 'react-native';
import {palette} from './theme';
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

const Stack = createStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

function TabLabel({label, focused}: {label: string; focused: boolean}) {
  return (
    <View style={styles.tabLabel}>
      <View style={[styles.tabDot, {backgroundColor: focused ? palette.accent : 'transparent'}]} />
      <Txt variant="caption" weight={focused ? 'bold' : 'regular'} color={focused ? palette.text : palette.muted}>
        {label}
      </Txt>
    </View>
  );
}

function Tabs() {
  const {lang} = useProgress();
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarShowLabel: false,
      }}>
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{tabBarIcon: ({focused}) => <TabLabel label={t('home', lang)} focused={focused} />}}
      />
      <Tab.Screen
        name="Learn"
        component={LearnScreen}
        options={{tabBarIcon: ({focused}) => <TabLabel label={t('learn', lang)} focused={focused} />}}
      />
      <Tab.Screen
        name="Academy"
        component={AcademyScreen}
        options={{tabBarIcon: ({focused}) => <TabLabel label={t('academy', lang)} focused={focused} />}}
      />
      <Tab.Screen
        name="Practice"
        component={PracticeScreen}
        options={{tabBarIcon: ({focused}) => <TabLabel label={t('practice', lang)} focused={focused} />}}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{tabBarIcon: ({focused}) => <TabLabel label={t('settings', lang)} focused={focused} />}}
      />
    </Tab.Navigator>
  );
}

export default function Navigation() {
  const {lang} = useProgress();
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {backgroundColor: palette.bg},
          headerTintColor: palette.text,
          headerTitleStyle: {fontFamily: lang === 'fa' ? 'Samim-Bold' : undefined, fontSize: 18},
          headerShadowVisible: false,
          cardStyle: {backgroundColor: palette.bg},
        }}>
        <Stack.Screen name="Tabs" component={Tabs} options={{headerShown: false}} />
        <Stack.Screen name="Collection" component={CollectionScreen} />
        <Stack.Screen name="Detail" component={DetailScreen} />
        <Stack.Screen name="Mitre" component={MitreScreen} options={{title: 'MITRE ATT&CK v19'}} />
        <Stack.Screen name="Quiz" component={QuizScreen} options={{title: t('quiz', lang)}} />
        <Stack.Screen name="Simulator" component={SimulatorScreen} options={{title: t('simulator', lang)}} />
        <Stack.Screen name="Heatmap" component={HeatmapScreen} options={{title: t('heatmap', lang)}} />
        <Stack.Screen name="Flashcards" component={FlashcardsScreen} options={{title: t('flashcards', lang)}} />
        <Stack.Screen name="Health" component={HealthScreen} options={{title: t('health', lang)}} />
        <Stack.Screen name="Search" component={SearchScreen} options={{title: t('search', lang)}} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: palette.surface,
    borderTopColor: palette.borderSoft,
    borderTopWidth: 1,
    height: 62,
    paddingBottom: 8,
    paddingTop: 6,
  },
  tabLabel: {alignItems: 'center', gap: 3},
  tabDot: {width: 18, height: 3, borderRadius: 2},
});
