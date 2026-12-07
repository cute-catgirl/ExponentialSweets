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
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-stone preview-icon"><path d="M11.264 2.205A4 4 0 0 0 6.42 4.211l-4 8a4 4 0 0 0 1.359 5.117l6 4a4 4 0 0 0 4.438 0l6-4a4 4 0 0 0 1.576-4.592l-2-6a4 4 0 0 0-2.53-2.53z"/><path d="M11.99 22 14 12l7.822 3.184"/><path d="M14 12 8.47 2.302"/></svg>
        <Text style={styles.resourceText}>
          {game.storedResources["rock"] ?? 0} Candy Rocks
        </Text>
      </View>
      <UpgradeList buyCount={buyCount}></UpgradeList>
    </ScrollView>
  );
}
