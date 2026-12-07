import { Building } from "@/data/Building";
import { getResourceById } from "@/data/Resources";
import { useGameState } from "@/gameState";
import { styles } from "@/styling/Universal";
import { Lucide } from "@react-native-vector-icons/lucide";
import { Text, View } from "react-native";
import ProgressBar from "./ProgressBar";

export default function BuildingCard({ building }: { building: Building }) {
  const game = useGameState();
  return (
    <View style={[styles.card, { backgroundColor: building.color }]}>
      <Text style={styles.cardTitle}>{building.name}</Text>
      <View style={styles.progressBarContainer}>
        <Text style={styles.resourceNum}>
          {building.takes &&
            building.takes?.amount +
              " " +
              getResourceById(building.takes?.resourceId)?.name}
        </Text>
        <Lucide name="arrow-right" />
        <ProgressBar
          style={{ flex: 1, backgroundColor: "lightblue" }}
          fillStyle={{ backgroundColor: "blue" }}
          value={game.buildingTimers[building.id]}
          max={building.baseTime}
        />
        <Lucide name="arrow-right" />
        <Text style={styles.resourceNum}>
          {building.gives.amount +
            " " +
            getResourceById(building.gives.resourceId)?.name}
        </Text>
      </View>
    </View>
  );
}
