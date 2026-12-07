import { startGameLoop, stopGameLoop } from "@/gameLoop";
import { Nunito_300Light } from "@expo-google-fonts/nunito/300Light";
import { Nunito_400Regular } from "@expo-google-fonts/nunito/400Regular";
import { Nunito_600SemiBold } from "@expo-google-fonts/nunito/600SemiBold";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { useEffect } from "react";
export default function RootLayout() {
  useFonts({
    Nunito: Nunito_400Regular,
    "Nunito Light": Nunito_300Light,
    "Nunito SemiBold": Nunito_600SemiBold,
  });
  useEffect(() => {
    startGameLoop();
    return () => {
      stopGameLoop();
    };
  }, []);
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}
