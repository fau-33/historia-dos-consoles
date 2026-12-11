import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { Image, StyleSheet } from 'react-native';
import type { ImageSourcePropType } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ConsoleScreen } from './src/components/ConsoleScreen';
import { CONSOLE_VISUALS } from './src/data/consoleAssets';

export type RootTabParamList = {
  Xbox: undefined;
  PlayStation: undefined;
  Nintendo: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

const TAB_ICONS: Record<keyof RootTabParamList, ImageSourcePropType> = {
  Xbox: CONSOLE_VISUALS.xbox.tabIcon,
  PlayStation: CONSOLE_VISUALS.playstation.tabIcon,
  Nintendo: CONSOLE_VISUALS.nintendo.tabIcon,
};

function XboxScreen() {
  return <ConsoleScreen consoleId="xbox" />;
}

function PlayStationScreen() {
  return <ConsoleScreen consoleId="playstation" />;
}

function NintendoScreen() {
  return <ConsoleScreen consoleId="nintendo" />;
}

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="dark" />
        <Tab.Navigator
          initialRouteName="Xbox"
          screenOptions={({ route }) => ({
            headerStyle: styles.header,
            headerTitleStyle: styles.headerTitle,
            headerTitleAlign: 'left',
            headerShadowVisible: true,
            tabBarActiveTintColor: '#007AFF',
            tabBarInactiveTintColor: '#8E8E93',
            tabBarStyle: styles.tabBar,
            tabBarLabelStyle: styles.tabBarLabel,
            tabBarIcon: ({ focused, size }) => (
              <Image
                source={TAB_ICONS[route.name]}
                style={[
                  styles.tabIcon,
                  {
                    width: size,
                    height: size,
                    opacity: focused ? 1 : 0.65,
                  },
                ]}
                resizeMode="contain"
              />
            ),
          })}
        >
          <Tab.Screen
            name="Xbox"
            component={XboxScreen}
            options={{ title: 'Xbox' }}
          />
          <Tab.Screen
            name="PlayStation"
            component={PlayStationScreen}
            options={{ title: 'PlayStation' }}
          />
          <Tab.Screen
            name="Nintendo"
            component={NintendoScreen}
            options={{ title: 'Nintendo' }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#FFFFFF',
  },
  headerTitle: {
    color: '#1A1A1A',
    fontSize: 18,
    fontWeight: '500',
  },
  tabBar: {
    backgroundColor: '#FFFFFF',
    borderTopColor: '#E5E5E5',
  },
  tabBarLabel: {
    fontSize: 11,
    fontWeight: '500',
  },
  tabIcon: {
    alignSelf: 'center',
  },
});
