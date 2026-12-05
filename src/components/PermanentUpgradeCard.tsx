import { getBuildingById } from "@/data/Building";
import { PermanentUpgrade } from "@/data/Rebirth";
import { getUpgradeTypeById } from "@/data/Upgrade";
import { useGameState } from "@/gameState";
import { Pressable, StyleSheet, Text, View } from "react-native";
import ProgressBar from "./ProgressBar";

export default function PermanentUpgradeCard({
  upgrade,
}: {
  upgrade: PermanentUpgrade;
}) {
  const game = useGameState();

  const building = getBuildingById(upgrade.buildingId);
  const amountOwned = game.permanentUpgradesOwned[upgrade.id] ?? 0;
  const isMaxed = amountOwned >= upgrade.maxOwned;
  const canBuy =
    !isMaxed &&
    (game.storedResources[upgrade.cost.resourceId] ?? 0) >=
      upgrade.cost.amount;

  const description = (
    getUpgradeTypeById(upgrade.upgradeTypeId)?.description || "unknown"
  )
    .replaceAll("{building}", building?.name || "unknown")
    .replaceAll("{amount}", upgrade.upgradeEffect * 100 + "%");

  // pay the cost and add the upgrade
  const handleBuy = () => {
    game.removeResource(upgrade.cost.resourceId, upgrade.cost.amount);
    game.addPermanentUpgrade(upgrade.id, 1);
  };

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: upgrade.color ?? building?.color },
      ]}
    >
      <Text style={styles.cardTitle}>{upgrade.name}</Text>
      <Text style={styles.cardText}>{description}</Text>
      <View style={styles.progressBarContainer}>
        <ProgressBar
          style={{ flex: 1, backgroundColor: "lightblue" }}
          fillStyle={{ backgroundColor: "blue" }}
          value={amountOwned}
          max={upgrade.maxOwned}
        />
        <Text style={styles.cardText}>
          {amountOwned} / {upgrade.maxOwned}
        </Text>
      </View>
      <Pressable
        style={[styles.button, !canBuy && styles.buttonDisabled]}
        disabled={!canBuy}
        onPress={handleBuy}
      >
        <Text style={styles.buttonText}>
          {isMaxed
            ? "Maxed"
            : `Buy for ${upgrade.cost.amount} Sugar Crystals`}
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
    backgroundColor: "lightblue",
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
