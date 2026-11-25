"use client"
import { useState } from "react";
import { View } from "react-native";
import { upgrades } from "@/data/Upgrade";
import { players } from "@/data/Player";
import UpgradeList from "@/components/UpgradeList";
import UpgradeBuyOptions from "@/components/UpgradeBuyOptions";

const UpgradeCardTest = () => {
    const player = players[0];

    // use state
    const [buyCount, setBuyCount] = useState(1);
    const changeBuyCount = (newBuyCount: number) => {
        setBuyCount(newBuyCount);
    }

    return (
        <View>
            <UpgradeBuyOptions
                curBuyCount={buyCount}
                setNewBuyCount={changeBuyCount}
            />
            <UpgradeList 
                upgrades={upgrades}
                player={player}
                buyCount={buyCount}
            />
        </View>
    )
};

export default UpgradeCardTest;