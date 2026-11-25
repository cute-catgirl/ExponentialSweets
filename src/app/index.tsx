import { StyleSheet, Text, View } from "react-native";
import UpgradeTest from "@/components/UpgradeTest";

export default function Index() {
  return (
    <View style={styles.container}>
      {/* <Text>Edit src/app/index.tsx to edit this screen.</Text> */}
      <UpgradeTest />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
