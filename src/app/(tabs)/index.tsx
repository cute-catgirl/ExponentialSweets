import BuildingList from "@/components/BuildingList";
import { useGameState } from "@/gameState";
import { styles } from "@/styling/Universal";
import { View } from "react-native";

export default function Index() {
  const game = useGameState();
  return (
    <View style={styles.container}>
      <BuildingList />
    </View>
  );
}
