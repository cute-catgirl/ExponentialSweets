"use client";
import UpgradeCard from "@/components/UpgradeCard";
import { upgrades } from "@/data/Upgrade";
import { styles } from "@/styling/Universal";
import { View } from "react-native";

interface UpgradeListProps {
  buyCount: number;
}

const UpgradeList = ({ buyCount }: UpgradeListProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.list}>
        {upgrades.map((upgrade) => (
          <UpgradeCard key={upgrade.id} upgrade={upgrade} buyCount={buyCount} />
        ))}
      </View>
    </View>
  );
};

export default UpgradeList;
