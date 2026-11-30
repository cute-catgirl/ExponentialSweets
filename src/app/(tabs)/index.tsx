import { buildings } from "@/data/Building";
import { useGameState } from "@/gameState";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Index() {
  const game = useGameState();
  return (
    <View style={styles.container}>
      <Pressable
        style={styles.bigButton}
        onPress={() => {
          game.addResource("syrup", 1);
        }}
      >
        <Text style={styles.bigButtonText}>+1 Syrup</Text>
      </Pressable>
      <Text>{(game.storedResources["syrup"] || 0).toFixed(2)} syrup</Text>
      <Text>
        {(game.buildingTimers["boiler"] || 0).toFixed(2) +
          "/" +
          buildings[0].baseTime}
      </Text>
      <Text>
        {(game.storedResources["boiling_syrup"] || 0).toFixed(2)} boiling syrup
      </Text>
      <Text>{game.buildingTimers["flavor_adder"]}</Text>
      <Text>
        {(game.storedResources["flavored_syrup"] || 0).toFixed(2)} flavored
        syrup
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  bigButton: {
    backgroundColor: "blue",
    alignItems: "center",
    justifyContent: "center",
    padding: 4,
    width: "90%",
    borderRadius: 16,
    marginBottom: 8,
  },
  bigButtonText: {
    color: "white",
    fontSize: 48,
  },
});
