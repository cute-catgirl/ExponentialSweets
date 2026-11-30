import BuildingList from "@/components/BuildingList";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Pressable style={styles.bigButton}>
        <Text style={styles.bigButtonText}>+1</Text>
      </Pressable>
      <BuildingList></BuildingList>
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
    padding: 8,
    width: "90%",
    borderRadius: 16,
    marginBottom: 8,
  },
  bigButtonText: {
    color: "white",
    fontSize: 48,
  },
});
