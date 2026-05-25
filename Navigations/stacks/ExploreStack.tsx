import ExploreScreen from "@/src/screens/Main/ExploreScreen";
import { createStackNavigator } from "@react-navigation/stack";

const Stack = createStackNavigator();

export default function ExploreStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ExploreScreen" component={ExploreScreen} />
      {/* add more screens here as needed */}
    </Stack.Navigator>
  );
}
