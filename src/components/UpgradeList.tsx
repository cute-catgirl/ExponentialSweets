"use client";
import UpgradeCard from "@/components/UpgradeCard";
import { upgrades } from "@/data/Upgrade";
import { StyleSheet, View } from "react-native";

interface UpgradeListProps {
  buyCount: number;
}

const UpgradeList = ({ buyCount }: UpgradeListProps) => {
  return (
    <View>
      {upgrades.map((upgrade) => (
        <UpgradeCard key={upgrade.id} upgrade={upgrade} buyCount={buyCount} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({});

export default UpgradeList;
