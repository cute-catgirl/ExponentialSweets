import RebirthCard from "@/components/RebirthCard";
import UpgradeCard from "@/components/UpgradeCard";
import { permanentUpgrades } from "@/data/Upgrade";
import { useGameState } from "@/gameState";
import { styles } from "@/styling/Universal";
import { Lucide } from "@react-native-vector-icons/lucide";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function Rebirth() {
  const game = useGameState();
  return (
    <ScrollView style={rebirthStyles.scrollView} contentContainerStyle={rebirthStyles.content}>
      <View style={styles.list}>
        <View style={[styles.resourceTextContainer, styles.resTextContainerIcon]}>
          <Lucide name="gem" size={20} />
          <Text style={styles.resourceText}>
            {game.storedResources["sugar_crystals"] ?? 0} Sugar Crystals
          </Text>
        </View>
        <RebirthCard />
        <Text style={styles.sectionTitle}>Permanent Upgrades</Text>
        {permanentUpgrades.map((upgrade) => (
          <UpgradeCard key={upgrade.id} upgrade={upgrade} />
        ))}
      </View>
    </ScrollView>
  );
}

const rebirthStyles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "flex-start",
    paddingBottom: 24,
  },
});
