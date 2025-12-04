import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';
import CodeVerificationScreen from '../screens/CodeVerificationScreen';
import AppTabs from './AppTabs';
import { SCREENS } from '../constants/screens';
import ServiceDetailsScreen from '../screens/ServiceDetailsScreen';
import { useColors } from '../constants/colors';

const Stack = createNativeStackNavigator();

export default function RootStack() {
    const colors = useColors();
  return (
    <Stack.Navigator screenOptions={{

                headerStyle: { backgroundColor: colors.card },
                headerTintColor: colors.text,
                headerTitleStyle: { fontWeight: 'bold' },
                animation: 'slide_from_right',
                animationDuration: 250,
        }}>
      <Stack.Screen name={SCREENS.Login} component={LoginScreen} options={{ headerShown: false }} />
      <Stack.Screen
        name={SCREENS.CodeVerification}
        component={CodeVerificationScreen}
      />

      <Stack.Screen name="AppTabs" component={AppTabs} />
      <Stack.Screen name={SCREENS.ServiceDetails} options={{
                                                            title: 'Service Details',
                                                            headerBackTitle: 'Back',
                                                          }} component={ServiceDetailsScreen} />
    </Stack.Navigator>
  );
}