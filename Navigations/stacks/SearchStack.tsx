import SearchScreen from "@/src/screens/Main/SearchScreen";
import { createStackNavigator } from "@react-navigation/stack";

const Stack = createStackNavigator();

export default function SearchStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SearchScreen" component={SearchScreen} />
      {/* add more screens here as needed */}
    </Stack.Navigator>
  );
}
