import BuildingList from "@/components/BuildingList";
import { useGameState } from "@/gameState";
import { styles } from "@/styling/Universal";
import { Pressable, Text, View, useWindowDimensions } from "react-native";

export default function Index() {
  const game = useGameState();
  const { height } = useWindowDimensions();

  const handleTap = () => {
    game.addResource("syrup", 1);
  };

  return (
    <View style={styles.homeContainer}>
      <Pressable
        style={({ pressed }) => [
          styles.bigButton,
          styles.tapButton,
          pressed && styles.buttonActive,
        ]}
        onPress={handleTap}
      >
        <Text
          style={[styles.bigButtonText, { fontSize: Math.min(48, height * 0.07) }]}
          selectable={false}
        >
          +1 Syrup
        </Text>
      </Pressable>
      <BuildingList />
    </View>
  );
}
