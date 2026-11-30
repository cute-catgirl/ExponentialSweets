import { Lucide } from "@react-native-vector-icons/lucide";
import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <Lucide size={28} name="home" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="upgrades"
        options={{
          title: "Upgrades",
          tabBarIcon: ({ color }) => (
            <Lucide size={28} name="flask-conical" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="rebirth"
        options={{
          title: "Rebirth",
          tabBarIcon: ({ color }) => (
            <Lucide size={28} name="arrow-big-up-dash" color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
