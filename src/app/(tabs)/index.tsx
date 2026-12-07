import BuildingList from "@/components/BuildingList";
import { useGameState } from "@/gameState";
import { styles } from "@/styling/Universal";
import { Pressable, ScrollView, Text } from "react-native";

export default function Index() {
  const game = useGameState();

  const handleTap = () => {
    game.addResource("syrup", 1);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Pressable 
        style={({ pressed }) => [
          styles.bigButton,
          pressed && styles.bigButtonActive,
        ]}
       onPress={handleTap}>
        <Text style={styles.bigButtonText} selectable={false}>+1 Syrup</Text>
      </Pressable>
      <BuildingList />
    </ScrollView>
  );
}
