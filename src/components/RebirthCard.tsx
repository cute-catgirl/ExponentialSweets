import { candyPerCrystal } from "@/data/Rebirth";
import { useGameState } from "@/gameState";
import { styles } from "@/styling/Universal";
import { Pressable, Text, View } from "react-native";
import ProgressBar from "./ProgressBar";

export default function RebirthCard() {
  const game = useGameState();

  const candy = game.storedResources["candy"] ?? 0;
  // 1 sugar crystal for every 1000 candy
  const crystalsGained = Math.floor(candy / candyPerCrystal);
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
          value={Math.min(candy, candyPerCrystal)}
          max={candyPerCrystal}
        />
        <Text style={styles.cardText}>
          {Math.floor(candy)} / {candyPerCrystal} Candy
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
