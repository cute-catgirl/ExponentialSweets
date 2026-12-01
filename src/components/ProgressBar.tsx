import { StyleSheet, View, ViewStyle } from "react-native";

interface ProgressBarProps {
  value: number;
  max: number;
  style?: ViewStyle;
  fillStyle?: ViewStyle;
}

export default function ProgressBar({
  value,
  max,
  style,
  fillStyle,
}: ProgressBarProps) {
  const fillPercentage = (value / max) * 100;
  return (
    <View style={[styles.progressBar, style]}>
      <View
        style={[
          { width: fillPercentage + "%" },
          styles.progressBarFill,
          fillStyle,
        ]}
      ></View>
    </View>
  );
}

const styles = StyleSheet.create({
  progressBar: {
    height: 20,
    backgroundColor: "gray",
    borderRadius: 9999,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: "black",
  },
});
