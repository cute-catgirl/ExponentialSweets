import UpgradeBuyOptions from "@/components/UpgradeBuyOptions";
import UpgradeList from "@/components/UpgradeList";
import { useGameState } from "@/gameState";
import { styles } from "@/styling/Universal";
import { Tabs } from "expo-router";
import { useState } from "react";
import { ScrollView, Text, View } from "react-native";

export default function Upgrades() {
  const game = useGameState();
  const [buyCount, setBuyCount] = useState(1);
  return (
    <ScrollView>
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
      <View style={[styles.resourceTextContainer, styles.resTextContainerIcon]}>
        <Text style={styles.resourceText}>
          {Math.floor(game.storedResources["rock"] ?? 0)} Candy Rock
        </Text>
      </View>
      <UpgradeList buyCount={buyCount}></UpgradeList>
    </ScrollView>
  );
}
