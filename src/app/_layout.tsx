import {Stack} from "expo-router";
import {useColorScheme} from "react-native";

export default function RootLayout() {
  const scheme = useColorScheme();
  const isDark = scheme === "dark";
  return (
    <Stack screenOptions={{headerShown: false, contentStyle: {backgroundColor: isDark ? "#111" : "#f5f5f5"}}} />
  );
}
