"use client"
import { useState } from "react";
import { Text, View, StyleSheet } from "react-native";
import { Upgrade } from "@/data/Upgrade";
import { OwnedUpgrade} from "@/data/Player"

interface UpgradeCardProps {
    upgrade: Upgrade,
    playerCurrency: number,
    playerUpgrade: OwnedUpgrade,
}

const UpgradeCard = ({upgrade, playerCurrency, playerUpgrade}: UpgradeCardProps) => {
    // use states
    const [buyCount, setBuyCount] = useState(1);
    const handleReduceBuyCount = () => {
        const newBuyCount = buyCount - 1;
        if (newBuyCount > 0) {
            setBuyCount(newBuyCount)
        }
    }
    const handleIncreaseBuyCount = () => {
        const newBuyCount = buyCount + 1;
        if ((upgrade.cost * newBuyCount) <= playerCurrency) {
            setBuyCount(newBuyCount);
        }
    }
    const handleMaxBuyCount = () => {
        const newBuyCount = Math.floor(playerCurrency / upgrade.cost);
        if (newBuyCount >= 1) {
            setBuyCount(newBuyCount);
        }
    }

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
                    Buy:
                </Text>
                <View style={styles.buyAmmountOptions}>
                    <button 
                        onClick={handleReduceBuyCount}
                        style={styles.buyAmountButton}
                    >
                        -
                    </button>
                    <Text style={styles.buyAmountText}>
                        {buyCount}
                    </Text>
                    <button 
                        onClick={handleIncreaseBuyCount}
                        style={styles.buyAmountButton}
                    >
                        +
                    </button>
                    <button 
                        onClick={handleMaxBuyCount}
                        style={styles.buyAmountButton}
                    >
                        max
                    </button>
                </View>
                <button
                    style={styles.buyConfirmButton}
                >
                    Buy for ${buyCount * upgrade.cost}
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
    buyAmmountOptions: {
        flexDirection: "row",
        backgroundColor: "#00ff59",
        padding: 2,
    },
    buyAmountText: {
        flexGrow: 1,
        textAlign: "center",
    },
    buyAmountButton: {

    },
    buyConfirmButton: {

    }
});

export default UpgradeCard;