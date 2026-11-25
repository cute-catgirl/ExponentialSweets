// "use client"
// import { useState } from "react";
// import { View, StyleSheet } from "react-native";
import { upgrades } from "@/data/Upgrade";
import { players } from "@/data/Player";
import UpgradeList from "@/components/UpgradeList";

const UpgradeCardTest = () => {
    const player = players[0]
    
    
    return (
        <UpgradeList 
            upgrades={upgrades}
            player={player}
        />
    )
};

export default UpgradeCardTest;