import BuildingList from "@/components/BuildingList";
import { useGameState } from "@/gameState";
import { StyleSheet, View } from "react-native";

export default function Index() {
  const game = useGameState();
  return (
    <View style={styles.container}>
      <BuildingList />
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
