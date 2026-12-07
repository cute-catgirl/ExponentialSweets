import { getRebirthCost } from "@/data/Rebirth";
import { useGameState } from "@/gameState";
import { styles } from "@/styling/Universal";
import { Pressable, Text, View } from "react-native";
import ProgressBar from "./ProgressBar";

export default function RebirthCard() {
  const game = useGameState();

  const rockMade = game.totalMade["rock"] ?? 0;
  const rebirthCost = getRebirthCost(game.rebirthCount);
  // 1 sugar crystal for every rebirthCost rock made since the last rebirth
  const crystalsGained = Math.floor(rockMade / rebirthCost);
  const canRebirth = crystalsGained > 0;

  return (
    <View style={[styles.card, styles.rebirthCard]}>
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
          {Math.floor(rockMade)} / {rebirthCost} Candy Rock made
        </Text>
      </View>
      <Pressable
          style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonActive,
          !canRebirth && styles.buttonDisabled,
          ]}
        disabled={!canRebirth}
        onPress={() => game.rebirth(crystalsGained)}
      >
        <Text style={styles.buttonText} selectable={false}>
          Rebirth for +{crystalsGained} Sugar Crystals
        </Text>
      </Pressable>
    </View>
  );
}
