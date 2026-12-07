import UpgradeBuyOptions from "@/components/UpgradeBuyOptions";
import UpgradeList from "@/components/UpgradeList";
import { useGameState } from "@/gameState";
import { styles } from "@/styling/Universal";
import { Lucide } from "@react-native-vector-icons/lucide";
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
        <Lucide name="stone" size={20} />
        <Text style={styles.resourceText}>
          {game.storedResources["rock"] ?? 0} Candy Rocks
        </Text>
      </View>
      <UpgradeList buyCount={buyCount}></UpgradeList>
    </ScrollView>
  );
}
