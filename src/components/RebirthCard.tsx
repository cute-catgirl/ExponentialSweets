import { getRebirthCost } from "@/data/Rebirth";
import { useGameState } from "@/gameState";
import { Pressable, StyleSheet, Text, View } from "react-native";
import ProgressBar from "./ProgressBar";

export default function RebirthCard() {
  const game = useGameState();

  const rockMade = game.totalMade["rock"] ?? 0;
  const rebirthCost = getRebirthCost(game.rebirthCount);
  const crystalsGained = Math.floor(rockMade / rebirthCost);
  const canRebirth = crystalsGained > 0;

  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Rebirth</Text>
      <Text style={styles.cardText}>
        Reset your progress to get Sugar Crystals for permanent upgrades.
      </Text>
      <View style={styles.progressBarContainer}>
        <ProgressBar
          style={{ flex: 1, backgroundColor: "lightblue" }}
          fillStyle={{ backgroundColor: "blue" }}
          value={Math.min(rockMade, rebirthCost)}
          max={rebirthCost}
        />
        <Text style={styles.cardText}>
          {Math.floor(rockMade)} / {rebirthCost} Rock made
        </Text>
      </View>
      <Pressable
        style={[styles.button, !canRebirth && styles.buttonDisabled]}
        disabled={!canRebirth}
        onPress={() => game.rebirth(crystalsGained)}
      >
        <Text style={styles.buttonText}>
          Rebirth for +{crystalsGained} Sugar Crystals
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 8,
    width: "100%",
    borderRadius: 16,
    backgroundColor: "lightgreen",
    boxShadow: "0px 1px 2px gray",
    gap: 4,
  },
  cardTitle: {
    fontSize: 24,
    color: "black",
    fontFamily: "Nunito SemiBold",
  },
  cardText: {
    fontSize: 12,
    color: "black",
    fontFamily: "Nunito",
  },
  progressBarContainer: {
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
    minHeight: 30,
  },
  button: {
    backgroundColor: "blue",
    alignItems: "center",
    padding: 8,
    borderRadius: 16,
  },
  buttonDisabled: {
    backgroundColor: "gray",
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontFamily: "Nunito SemiBold",
  },
});
