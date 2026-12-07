import BuildingList from "@/components/BuildingList";
import { useGameState } from "@/gameState";
import { Pressable, ScrollView, StyleSheet, Text } from "react-native";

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

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 20,
  },
  bigButton: {
    backgroundColor: "#f8c471",
    alignItems: "center",
    justifyContent: "center",
    padding: 4,
    width: "90%",
    borderRadius: 16,
    marginBottom: 8,
    boxShadow: "0px 1px 2px gray",
  },
  bigButtonText: {
    color: "#7b3f00",
    fontSize: 48,
    fontFamily: "Nunito SemiBold",
  },
});
