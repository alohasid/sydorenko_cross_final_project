import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Image, StyleSheet, View, Text } from 'react-native';
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';
import CartScreen from '../screens/CartScreen'
import { SCREENS } from '../constants/screens';
import { useColors } from '../constants/colors';
import { lazy } from 'react';
import { useSelector } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

export default function AppTabs() {
    const colors = useColors();

    const styles = StyleSheet.create({
      tabBar: { backgroundColor: '#fff', borderTopWidth: 0, elevation: 8 },
      icon: { width: 24, height: 24, tintColor: '#888' },
      activeIcon: { backgroundColor: colors.lightGray, borderRadius: 12, padding: 4 },
    });

    const cartCount = useSelector((state: RootState) => state.cart.items.length);

    function TabIcon({ source, focused }: { source: any; focused: boolean }) {
      return (
        <View style={focused ? styles.activeIcon : null}>
          <Image source={source} style={styles.icon} />
        </View>
      );
    }

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
                tabBarActiveTintColor: '#00C2FF',
                tabBarInactiveTintColor: '#888',
                tabBarStyle: {
                  backgroundColor: colors.card,
                  borderTopColor: colors.border,
                },
                tabBarLabelStyle: { fontWeight: '600' },
                tabBarShowLabel: true,
      }}>
      <Tab.Screen
        name={SCREENS.Home}
        component={lazy(() => import('../screens/HomeScreen'))}
        options={{
          tabBarIcon: ({ color }) => <Ionicons name="home-outline" size={24} color={color} />,
        }}
      />
      <Tab.Screen
          name={SCREENS.Cart}
          component={lazy(() => import('../screens/CartScreen'))}
          options={{
            tabBarLabel: 'Cart',
            tabBarBadge: cartCount > 0 ? cartCount : undefined,
            tabBarIcon: ({ color }) => (
                        <View>
                          <Ionicons name="cart-outline" size={28} color={color} />
                          {cartCount > 0 && (
                            <View style={{
                              position: 'absolute',
                              right: -6,
                              top: -3,
                              backgroundColor: '#FF3B30',
                              borderRadius: 10,
                              minWidth: 18,
                              height: 18,
                              justifyContent: 'center',
                              alignItems: 'center',
                            }}>
                              <Text style={{ color: 'white', fontSize: 12, fontWeight: 'bold' }}>
                                {cartCount}
                              </Text>
                            </View>
                          )}
                        </View>
                      ),
          }}
        />
        <Tab.Screen
                name={SCREENS.History}
                component={lazy(() => import('../screens/HistoryScreen'))}
                options={{
                  title: 'History',
                  tabBarIcon: ({ color }) => <Ionicons name="time-outline" size={24} color={color} />,
                }}
              />
      <Tab.Screen
        name={SCREENS.Profile}
        component={lazy(() => import('../screens/ProfileScreen'))}
        options={{
          tabBarIcon: ({ color }) => <Ionicons name="person-outline" size={24} color={color} />,
        }}
      />
      <Tab.Screen
        name={SCREENS.Settings}
        component={lazy(() => import('../screens/SettingsScreen'))}
        options={{
          tabBarIcon: ({ color }) => <Ionicons name="settings-outline" size={24} color={color} />,
        }}
      />
    </Tab.Navigator>
  );
}
