// "use client"
import { getBuildingById } from "@/data/Building";
import { getUpgradeTypeById, Upgrade } from "@/data/Upgrade";
import { useGameState } from "@/gameState";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface UpgradeCardProps {
  upgrade: Upgrade;
  buyCount: number;
}

const UpgradeCard = ({ upgrade, buyCount }: UpgradeCardProps) => {
  const game = useGameState();

  const building = getBuildingById(upgrade.buildingId);

  const level = game.buildingLevels.resourceId ?? 0;

  // get the max ammount of this upgrade that can possibly be bought
  const maxBuyCount = () => {
    return game.storedResources.rock / upgrade.cost.amount;
  };
  // gets the true buy count, since -1 is used to represent max
  const trueBuyCount = () => {
    // check if buy count is -1
    if (buyCount == -1) {
      // store the max amount buyable rounded down
      const maxBuyable = Math.floor(maxBuyCount());
      // return the max amount buyable, or 1, whichever is greater
      return Math.max(maxBuyable, 1);
    }
    // return the buy count since it was not max
    return buyCount;
  };
  // handles setting the text styling for the buy button
  const handleBuyButtonTextStyle = () => {
    // check if the cost is affordable
    if (trueBuyCount() <= maxBuyCount()) {
      // return buy button text styling
      return styles.buyButtonText;
    }
    // return the buy button text styling and the too expensive color styling
    return { ...styles.buyButtonText, ...styles.TooExpensiveColor };
  };

  const getUpgradeEffectDescription = () => {
    const description =
      getUpgradeTypeById(upgrade.upgradeTypeId)?.description || "unknown";
    return description
      .replaceAll("{building}", building?.name || "unknown")
      .replaceAll("{amount}", upgrade.upgradeEffect.toString());
  };

  const handleUpgradePurchase = () => {
    game.upgradeBuilding(upgrade.buildingId, trueBuyCount());
    game.removeResource("rock", trueBuyCount() * upgrade.cost.amount);
  };

  return (
    <View style={styles.upgradeCard}>
      <View style={styles.upgradeHeader}>
        <Text>{upgrade.name}</Text>
        <Text>(x{level})</Text>
      </View>
      <View style={styles.upgradeDetails}>
        {/* <Text>per stack: +${upgrade.baseEffect}/sec</Text>
        <Text>
          current impact: +${playerUpgrade.amountOwned * upgrade.baseEffect}/sec
        </Text> */}
      </View>
      <View style={styles.buySection}>
        <Text>buy x{trueBuyCount()}:</Text>
        <Pressable style={styles.buyButton} onClick={handleUpgradePurchase}>
          <Text style={handleBuyButtonTextStyle()}>
            cost: ${trueBuyCount() * upgrade.cost.amount}
          </Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  upgradeCard: {
    flexDirection: "column",
    borderWidth: 2,
    borderColor: "#000000",
  },
  upgradeHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#9500ff",
    padding: 5,
  },
  upgradeDetails: {
    flexDirection: "column",
    backgroundColor: "#00f2ff",
    padding: 10,
  },
  buySection: {
    flexDirection: "column",
    backgroundColor: "#00ffb7",
    padding: 10,
  },
  buyButton: {
    backgroundColor: "#00a5b4",
  },
  buyButtonText: {
    color: "#000000",
  },
  TooExpensiveColor: {
    color: "#ff0000",
  },
});

export default UpgradeCard;
