import "react-native-reanimated"

import { useFonts } from "expo-font"
import { Stack } from "expo-router"
import { StatusBar } from "expo-status-bar"

import {
    DarkTheme,
    DefaultTheme,
    ThemeProvider,
} from "@react-navigation/native"

import { useColorScheme } from "@/hooks/use-color-scheme"

export default function RootLayout() {
    const colorScheme = useColorScheme()
    const [loaded] = useFonts({
        SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
    })

    if (!loaded) {
        // Async font loading only occurs in development.
        return null
    }

    return (
        <ThemeProvider
            value={colorScheme === "dark" ? DarkTheme : DefaultTheme}
        >
            <Stack
                screenOptions={{
                    animation: "slide_from_right",
                    animationDuration: 300,
                }}
            >
                <Stack.Screen name="index" options={{ headerShown: false }} />
                <Stack.Screen name="login" options={{ headerShown: false }} />
                <Stack.Screen
                    name="register"
                    options={{ headerShown: false }}
                />
                <Stack.Screen
                    name="onboarding/age"
                    options={{ headerShown: false }}
                />
                <Stack.Screen
                    name="onboarding/weight"
                    options={{ headerShown: false }}
                />
                <Stack.Screen
                    name="onboarding/height"
                    options={{ headerShown: false }}
                />
                <Stack.Screen
                    name="onboarding/weight-goal"
                    options={{ headerShown: false }}
                />
                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                <Stack.Screen name="+not-found" />
            </Stack>
            <StatusBar style="auto" />
        </ThemeProvider>
    )
}
