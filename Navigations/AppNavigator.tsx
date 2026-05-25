import SigninScreen from "@/src/screens/Auth/SigninScreen";
import SignupScreen from "@/src/screens/Auth/SignupScreen";
import OnboardingScreen from "@/src/screens/root/onboardingScreen";
import SplashScreen from "@/src/screens/root/SplashScreens";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createStackNavigator } from "@react-navigation/stack";
import { useEffect, useState } from "react";
import MainTabNavigator from "./MainTabNavigator";

// import { View, ActivityIndicator, Image, StyleSheet } from 'react-native';

const Stack = createStackNavigator();

export default function AppNavigator() {
  const [isReady, setIsReady] = useState(false);
  const [initialRoute, setInitialRoute] = useState("Splash");

  useEffect(() => {
    async function checkState() {
      await AsyncStorage.clear(); // ← add this line for testing, remove when done
      // Wait 2 seconds for splash to show
      await new Promise((resolve) => setTimeout(resolve, 5000));

      const onboarding = await AsyncStorage.getItem("onboarding_complete");
      const token = await AsyncStorage.getItem("user_token");

      if (!onboarding) {
        setInitialRoute("Onboarding");
      } else if (!token) {
        setInitialRoute("Signin");
      } else {
        setInitialRoute("Main");
      }
      setIsReady(true);
    }
    checkState();
  }, []);

  if (!isReady) {
    return <SplashScreen />;
  }

  return (
    <Stack.Navigator
      initialRouteName={initialRoute}
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="Signin" component={SigninScreen} />
      <Stack.Screen name="Signup" component={SignupScreen} />
      <Stack.Screen name="Main" component={MainTabNavigator} />
    </Stack.Navigator>
  );
}
