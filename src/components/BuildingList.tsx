"use client";
import BuildingCard from "@/components/BuildingCard";
import { buildings, isBuildingUnlocked } from "@/data/Building";
import { getResourceById } from "@/data/Resources";
import { useGameState } from "@/gameState";
import Lucide from "@react-native-vector-icons/lucide";
import { StyleSheet, Text, View } from "react-native";

const BuildingList = () => {
  const game = useGameState();
  return (
    <View style={styles.list}>
      {buildings
        .filter((building) => isBuildingUnlocked(building, game.upgradesOwned))
        .map((building, i) => (
        <View key={building.id}>
          {building.takes && (
            <View style={styles.resourceTextContainer}>
              {i > 0 && <Lucide name="arrow-down" size={20} />}
              <Text style={styles.resourceText}>
                {game.storedResources[building.takes.resourceId].toFixed(2)}{" "}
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

const styles = StyleSheet.create({
  list: {
    display: "flex",
    flex: 1,
    width: "90%",
    gap: 0,
    marginVertical: 20,
  },
  resourceTextContainer: {
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 5,
    gap: 5,
  },
  resourceText: {
    textAlign: "center",
    fontFamily: "Nunito SemiBold",
  },
});

export default BuildingList;
