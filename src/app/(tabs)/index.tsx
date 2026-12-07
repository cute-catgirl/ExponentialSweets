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
          {
            flex: 0,
            flexShrink: 0,
            height: Math.max(80, height * 0.16),
            minHeight: 80,
            paddingVertical: 4,
          },
          pressed && styles.bigButtonActive,
        ]}
        onPress={handleTap}
      >
        <Text
          style={[styles.bigButtonText, { fontSize: Math.min(36, height * 0.05) }]}
          selectable={false}
        >
          +1 Syrup
        </Text>
      </Pressable>
      <BuildingList />
    </View>
  );
}
