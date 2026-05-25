import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import ExploreStack from "./stacks/ExploreStack";
import HomeStack from "./stacks/HomeStack";
import SearchStack from "./stacks/SearchStack";

const Tab = createBottomTabNavigator();

export default function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#6C47FF",
        tabBarInactiveTintColor: "#999",
        tabBarStyle: { backgroundColor: "#fff", borderTopColor: "#eee" },
        tabBarIcon: ({ color, size }) => {
          let iconName: any;
          if (route.name === "HomeTab") iconName = "home-outline";
          if (route.name === "SearchTab") iconName = "search-outline";
          if (route.name === "ExploreTab") iconName = "compass-outline";
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeStack}
        options={{ title: "Home" }}
      />
      <Tab.Screen
        name="SearchTab"
        component={SearchStack}
        options={{ title: "Search" }}
      />
      <Tab.Screen
        name="ExploreTab"
        component={ExploreStack}
        options={{ title: "Explore" }}
      />
    </Tab.Navigator>
  );
}
