import BuildingList from "@/components/BuildingList";
import { useGameState } from "@/gameState";
import { styles } from "@/styling/Universal";
import { View } from "react-native";

export default function Index() {
  const game = useGameState();

  const handleTap = () => {
    game.addResource("syrup", 1);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Pressable style={styles.bigButton} onPress={handleTap}>
        <Text style={styles.bigButtonText}>+1 Syrup</Text>
      </Pressable>
      <BuildingList />
    </ScrollView>
  );
}
