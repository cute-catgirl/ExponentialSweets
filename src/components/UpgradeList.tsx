"use client";
import UpgradeCard from "@/components/UpgradeCard";
import { upgrades } from "@/data/Upgrade";
import { ScrollView, StyleSheet, View } from "react-native";

interface UpgradeListProps {
  buyCount: number;
}

const UpgradeList = ({ buyCount }: UpgradeListProps) => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.list}>
        {upgrades.map((upgrade) => (
          <UpgradeCard key={upgrade.id} upgrade={upgrade} buyCount={buyCount} />
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  list: {
    width: "90%",
    gap: 10,
    marginVertical: 20,
  },
});

export default UpgradeList;
