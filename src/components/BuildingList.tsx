"use client";
import BuildingCard from "@/components/BuildingCard";
import { buildings } from "@/data/Building";
import { StyleSheet, View } from "react-native";

const BuildingList = () => {
  return (
    <View style={styles.list}>
      {buildings.map((building) => (
        <BuildingCard key={building.id} building={building} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  list: {
    display: "flex",
    flex: 1,
    width: "90%",
    gap: 20,
    marginVertical: 20,
  },
});

export default BuildingList;
