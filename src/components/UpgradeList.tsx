"use client"
import { useState } from "react";
import { View, StyleSheet } from "react-native";
import { Upgrade } from "@/data/Upgrade";
import { Player, OwnedUpgrade } from "@/data/Player"
import UpgradeCard from "@/components/UpgradeCard"

interface UpgradeListProps {
    upgrades: Upgrade[],
    player: Player,
    buyCount: number,
}

const UpgradeList = ({upgrades, player, buyCount}: UpgradeListProps) => {
    // function to get a particular upgrade from a player's list of upgrades
    const findUpgrade = (id: number) => {
        // search for upgrade
        for (let playerUpgrade of player.upgrades) {
            if (playerUpgrade.id == id) {
                return playerUpgrade
            }
        }
        // create new owned upgrade, since one was not found to match in the player's data
        const newOwnedUpgrade:OwnedUpgrade = {
            id: id,
            amountOwned: 0,
            prestigueBoost: 0,
        }
        // add the new owned upgrade to player's upgrades (NOT CODED)

        // return the new owned upgrade
        return newOwnedUpgrade
    }

    return (
        <View>
            {upgrades.map((upgrade) => (
                <UpgradeCard 
                    key={upgrade.id}
                    upgrade={upgrade}
                    playerUpgrade={findUpgrade(upgrade.id)}
                    buyCount={buyCount}
                    playerCurrency={player.baseCurrency}
                />
            ))}
        </View>
    )
};

const styles = StyleSheet.create({
    
});

export default UpgradeList;