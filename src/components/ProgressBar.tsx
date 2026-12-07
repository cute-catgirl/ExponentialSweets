import { styles } from "@/styling/Universal";
import { View, ViewStyle } from "react-native";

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
