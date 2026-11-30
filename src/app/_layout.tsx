import { startGameLoop, stopGameLoop } from "@/gameLoop";
import { Stack } from "expo-router";
import { useEffect } from "react";

export default function RootLayout() {
  useEffect(() => {
    startGameLoop();
    return () => {
      stopGameLoop();
    };
  });
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}
