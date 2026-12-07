import { getBuildingById } from "@/data/Building";
import { getResourceById } from "@/data/Resources";
import { getUpgradeTypeById, Upgrade } from "@/data/Upgrade";
import { useGameState } from "@/gameState";
import { styles } from "@/styling/Universal";
import { Pressable, Text, View } from "react-native";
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
  const remaining = upgrade.maxOwned ? upgrade.maxOwned - amountOwned : Infinity;
  const upgradeRate = 1.5; // speed at which the upgrade prices increase after purchase
  const funds = game.storedResources[upgrade.cost.resourceId] ?? 0;
  const maxAffordable = Math.floor(Math.log(funds / upgrade.cost.amount) / Math.log(upgradeRate) - amountOwned + 1);
  // -1 means "max"
  const count = Math.max(
    1,
    Math.min(
      buyCount === -1 ? Math.max(maxAffordable, 1) : (buyCount ?? 1),
      remaining,
    ),
  );
  const totalCost = Math.ceil(upgrade.cost.amount*(upgradeRate**(amountOwned+count-1)));
  const canBuy = !isMaxed && funds >= totalCost;

  const description = (
    getUpgradeTypeById(upgrade.upgradeTypeId)?.description || "unknown"
  )
    .replaceAll("{building}", building?.name || "unknown")
    .replaceAll("{amount}", upgrade.upgradeEffect * 100 + "%");

  // pay the cost, add the upgrade, and increase the cost
  const handleBuy = () => {
    game.removeResource(upgrade.cost.resourceId, totalCost);
    game.addUpgrade(upgrade.id, count);
    upgrade.cost.amount=Math.ceil(upgrade.cost.amount*(upgradeRate**amountOwned));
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
        style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonActive,
          !canBuy && styles.buttonDisabled,
        ]}
        disabled={!canBuy}
        onPress={handleBuy}
      >
        <Text style={styles.buttonText} selectable={false}>
          {isMaxed
            ? "Maxed"
            : <>Buy x{count} for <Text style={{ fontWeight: "bold" }}>{totalCost}</Text> {getResourceById(upgrade.cost.resourceId)?.name}</>
          }
        </Text>
      </Pressable>
    </View>
  );
}
