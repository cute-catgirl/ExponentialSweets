import PermanentUpgradeCard from "@/components/PermanentUpgradeCard";
import RebirthCard from "@/components/RebirthCard";
import { permanentUpgrades } from "@/data/Rebirth";
import { useGameState } from "@/gameState";
import { Lucide } from "@react-native-vector-icons/lucide";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function Rebirth() {
  const game = useGameState();
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.list}>
        <View style={styles.resourceTextContainer}>
          <Lucide name="gem" size={20} />
          <Text style={styles.resourceText}>
            {game.storedResources["sugar_crystals"] ?? 0} Sugar Crystals
          </Text>
        </View>
        <RebirthCard />
        <Text style={styles.sectionTitle}>Permanent Upgrades</Text>
        {permanentUpgrades.map((upgrade) => (
          <PermanentUpgradeCard key={upgrade.id} upgrade={upgrade} />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  list: {
    width: "90%",
    gap: 10,
    marginVertical: 20,
  },
  resourceTextContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 5,
  },
  sectionTitle: {
    marginTop: 20, // extra space between the rebirth card and the upgrades
    fontSize: 20,
    color: "black",
    fontFamily: "Nunito SemiBold",
  },
  resourceText: {
    fontSize: 18,
    fontFamily: "Nunito SemiBold",
  },
});
