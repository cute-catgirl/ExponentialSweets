"use client";
import BuildingCard from "@/components/BuildingCard";
import { buildings, isBuildingUnlocked } from "@/data/Building";
import { getResourceById } from "@/data/Resources";
import { useGameState } from "@/gameState";
import { styles } from "@/styling/Universal";
import Lucide from "@react-native-vector-icons/lucide";
import { Text, View } from "react-native";

const BuildingList = () => {
  const game = useGameState();
  return (
    <View style={[styles.list, styles.buildingList]}>
      {buildings
        .filter((building) => isBuildingUnlocked(building, game.upgradesOwned))
        .map((building, i) => (
        <View key={building.id}>
          {building.takes && (
            <View style={styles.resourceTextContainer}>
              {i > 0 && <Lucide name="arrow-down" size={20} />}
              <Text style={styles.resourceText}>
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
