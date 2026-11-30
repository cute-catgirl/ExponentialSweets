import UpgradeBuyOptions from "@/components/UpgradeBuyOptions";
import UpgradeList from "@/components/UpgradeList";
import { Tabs } from "expo-router";
import { useState } from "react";
import { StyleSheet, View } from "react-native";

export default function Upgrades() {
  const [buyCount, setBuyCount] = useState(0);
  return (
    <View style={styles.container}>
      <Tabs.Screen
        options={{
          headerRight: () => (
            <UpgradeBuyOptions
              curBuyCount={buyCount}
              setNewBuyCount={setBuyCount}
            ></UpgradeBuyOptions>
          ),
        }}
      ></Tabs.Screen>
      <UpgradeList buyCount={buyCount}></UpgradeList>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
