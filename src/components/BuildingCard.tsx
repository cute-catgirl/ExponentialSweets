import {
  Building,
  getBuildingCostMulti,
  getBuildingOutputMulti,
  getBuildingTimerMulti,
} from "@/data/Building";
import { getResourceById } from "@/data/Resources";
import { useGameState } from "@/gameState";
import { Lucide } from "@react-native-vector-icons/lucide";
import { StyleSheet, Text, View } from "react-native";
import ProgressBar from "./ProgressBar";

export default function BuildingCard({ building }: { building: Building }) {
  const game = useGameState();
  const effectiveGivesAmount = (
    building.gives.amount * getBuildingOutputMulti(building.id)
  ).toFixed(2);
  const effectiveTakesAmount = (
    building.takes
      ? building.takes.amount * getBuildingCostMulti(building.id)
      : 0
  ).toFixed(2);
  return (
    <View style={[styles.card, { backgroundColor: building.color }]}>
      <Text style={styles.cardTitle}>{building.name}</Text>
      <View style={styles.progressBarContainer}>
        {building.takes && (
          <>
            <Text style={styles.resourceNum}>
              {effectiveTakesAmount +
                " " +
                getResourceById(building.takes.resourceId)?.name}
            </Text>
            <Lucide name="arrow-right" />
          </>
        )}
        <ProgressBar
          style={{ flex: 1, backgroundColor: "lightblue" }}
          fillStyle={{ backgroundColor: "blue" }}
          value={game.buildingTimers[building.id]}
          max={building.baseTime * getBuildingTimerMulti(building.id)}
        />
        <Lucide name="arrow-right" />
        <Text style={styles.resourceNum}>
          {effectiveGivesAmount +
            " " +
            getResourceById(building.gives.resourceId)?.name}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 8,
    width: "100%",
    borderRadius: 16,
    backgroundColor: "lightblue",
    boxShadow: "0px 1px 2px gray",
  },
  cardTitle: {
    fontSize: 24,
    color: "black",
    fontFamily: "Nunito SemiBold",
  },
  resourceNum: {
    fontSize: 12,
    color: "black",
    fontFamily: "Nunito",
  },
  progressBarContainer: {
    flex: 1,
    flexDirection: "row",
    gap: 8,
    justifyContent: "center",
    alignItems: "center",
    minHeight: 30,
  },
});
