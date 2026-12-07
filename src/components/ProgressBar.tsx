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
  const fillPercentage =
    max > 0 ? Math.min(Math.max((value || 0) / max, 0), 1) * 100 : 0;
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
