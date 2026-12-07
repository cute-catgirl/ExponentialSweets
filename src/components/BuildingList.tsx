"use client";
import BuildingCard from "@/components/BuildingCard";
import { buildings } from "@/data/Building";
import { getResourceById } from "@/data/Resources";
import { useGameState } from "@/gameState";
import { styles } from "@/styling/Universal";
import Lucide from "@react-native-vector-icons/lucide";
import { StyleSheet, Text, View } from "react-native";

const BuildingList = () => {
  const game = useGameState();
  return (
    <View style={homeStyles.list}>
      {buildings.map((building, i) => (
        <View key={building.id} style={homeStyles.row}>
          {building.takes && (
            <View style={[styles.resourceTextContainer, homeStyles.resourceLabel]}>
              {i > 0 && <Lucide name="arrow-down" size={20} />}
              <Text style={[styles.resourceText, homeStyles.resourceText]}>
                {(game.storedResources[building.takes.resourceId] ?? 0).toFixed(2)}{" "}
                {getResourceById(building.takes.resourceId)?.name}
              </Text>
              <Lucide name="arrow-down" size={20} />
            </View>
          )}
          <BuildingCard building={building} />
        </View>
      ))}
    </View>
  );
};

export default BuildingList;

const homeStyles = StyleSheet.create({
  list: {
    flex: 5,
    width: "100%",
    gap: 4,
    minHeight: 0,
  },
  row: {
    flex: 1,
    minHeight: 0,
  },
  resourceLabel: {
    height: 60,
    marginVertical: 0,
    gap: 0,
    justifyContent: "space-between",
  },
  resourceText: {
    fontSize: 12,
  },
});
