import { getBuildingById } from "@/data/Building";
import { getResourceById } from "@/data/Resources";
import { getUpgradeTypeById, Upgrade } from "@/data/Upgrade";
import { useGameState } from "@/gameState";
import { Pressable, StyleSheet, Text, View } from "react-native";
import ProgressBar from "./ProgressBar";

export default function UpgradeCard({
  upgrade,
  buyCount,
}: {
  upgrade: Upgrade;
  buyCount?: number;
}) {
  const game = useGameState();

  const building = getBuildingById(upgrade.buildingId);
  const amountOwned = game.upgradesOwned[upgrade.id] ?? 0;
  const isMaxed = upgrade.maxOwned ? amountOwned >= upgrade.maxOwned : false;
  const remaining = upgrade.maxOwned
    ? upgrade.maxOwned - amountOwned
    : Infinity;
  const funds = game.storedResources[upgrade.cost.resourceId] ?? 0;
  const maxAffordable = Math.floor(funds / upgrade.cost.amount);
  // -1 means "max"
  const count = Math.max(
    1,
    Math.min(
      buyCount === -1 ? Math.max(maxAffordable, 1) : (buyCount ?? 1),
      remaining,
    ),
  );
  const totalCost = count * upgrade.cost.amount;
  const canBuy = !isMaxed && funds >= totalCost;

  const description = (
    getUpgradeTypeById(upgrade.upgradeTypeId)?.description || "unknown"
  )
    .replaceAll("{building}", building?.name || "unknown")
    .replaceAll("{amount}", upgrade.upgradeEffect * 100 + "%");

  // pay the cost and add the upgrade
  const handleBuy = () => {
    game.removeResource(upgrade.cost.resourceId, totalCost);
    game.addUpgrade(upgrade.id, count);
  };

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: upgrade.color ?? building?.color },
      ]}
    >
      <View style={styles.cardHeader}>
        <Text style={styles.cardTitle}>{upgrade.name}</Text>
        {!upgrade.maxOwned && <Text>{amountOwned}x</Text>}
      </View>
      <Text style={styles.cardText}>{description}</Text>
      {upgrade.maxOwned && (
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
      )}
      <Pressable
        style={[styles.button, !canBuy && styles.buttonDisabled]}
        disabled={!canBuy}
        onPress={handleBuy}
      >
        <Text style={styles.buttonText}>
          {isMaxed
            ? "Maxed"
            : `Buy x${count} for ${totalCost} ${getResourceById(upgrade.cost.resourceId)?.name}`}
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
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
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
