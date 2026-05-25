import DetailScreen from "@/src/screens/Main/DetailScreen";
import HomeScreen from "@/src/screens/Main/HomeScreen ";
import TestScreen from "@/src/screens/Main/testScreen";
import { createStackNavigator } from "@react-navigation/stack";

const Stack = createStackNavigator();

export default function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeScreen" component={HomeScreen} />
      <Stack.Screen name="Detail" component={DetailScreen} />
      <Stack.Screen name="test" component={TestScreen} />
    </Stack.Navigator>
  );
}
