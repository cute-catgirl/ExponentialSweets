import { Building } from "@/data/Building";
import { StyleSheet, Text, View } from "react-native";

export default function BuildingCard({ building }: { building: Building }) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{building.name}</Text>
      <View>
        <Text style={styles.resourceNum}></Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 8,
    width: "100%",
    borderRadius: 16,
    backgroundColor: "blue",
  },
  cardTitle: {
    fontSize: 24,
    color: "white",
  },
  resourceNum: {
    fontSize: 12,
    color: "white",
  },
});
