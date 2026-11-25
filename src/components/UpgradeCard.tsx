// "use client"
// import { useState } from "react";
import { Text, View, StyleSheet } from "react-native";
import { Upgrade } from "@/data/Upgrade";
import { OwnedUpgrade} from "@/data/Player"

interface UpgradeCardProps {
    upgrade: Upgrade,
    playerUpgrade: OwnedUpgrade,
    buyCount: number,
    playerCurrency: number,
}

const UpgradeCard = ({upgrade, playerUpgrade, buyCount, playerCurrency}: UpgradeCardProps) => {
    
    // get the max ammount of this upgrade that can possibly be bought
    const maxBuyCount = () => {
        return playerCurrency / upgrade.cost;
    };
    // gets the true buy count, since -1 is used to represent max
    const trueBuyCount = () => {
        // check if buy count is -1
        if (buyCount == -1) {
            // store the max amount buyable rounded down
            const maxBuyable = Math.floor(maxBuyCount());
            // return the max amount buyable, or 1, whichever is greater
            return Math.max(maxBuyable, 1);
        };
        // return the buy count since it was not max
        return buyCount;
    };
    // handles setting the text styling for the buy button
    const handleBuyButtonTextStyle = () => {
        // check if the cost is affordable
        if (trueBuyCount() <= maxBuyCount()) {
            // return buy button text styling
            return styles.buyButtonText;
        };
        // return the buy button text styling and the too expensive color styling
        return {...styles.buyButtonText, ...styles.TooExpensiveColor};
    };

    return (
        <View style={styles.upgradeCard}>
            <View style={styles.upgradeHeader}>
                <Text>
                    {upgrade.name}
                </Text>
                <Text>
                    (x{playerUpgrade.amountOwned})
                </Text>
            </View>
            <View style={styles.upgradeDetails}>
                <Text>
                    per stack: +${upgrade.baseEffect}/sec
                </Text>
                <Text>
                    current impact: +${playerUpgrade.amountOwned * upgrade.baseEffect}/sec
                </Text>
            </View>
            <View style={styles.buySection}>
                <Text>
                    buy x{trueBuyCount()}:
                </Text>
                <button
                    style={styles.buyButton}
                >
                    <Text style={handleBuyButtonTextStyle()}>
                        cost: ${trueBuyCount() * upgrade.cost}
                    </Text>
                </button>
            </View>
        </View>
    )
};

const styles = StyleSheet.create({
    upgradeCard: {
        flex: 1,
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
    }
});

export default UpgradeCard;