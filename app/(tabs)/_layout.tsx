import React from "react"

import {
    TabList,
    Tabs,
    TabSlot,
    TabTrigger,
    TabTriggerSlotProps,
} from "expo-router/ui"

import { Pressable, StyleSheet } from "react-native"

import { IconSymbol } from "@/components/ui/icon-symbol"

type TabButtonProps = TabTriggerSlotProps & {
    icon: string
}

function TabButton({ isFocused, icon, ...props }: TabButtonProps) {
    return (
        <Pressable
            {...props}
            style={[styles.tabButton, isFocused && styles.activeTabButton]}
        >
            <IconSymbol
                size={24}
                name={icon as any}
                color={isFocused ? "black" : "white"}
            />
        </Pressable>
    )
}

export default function TabLayout() {
    return (
        <Tabs>
            <TabSlot />

            <TabList style={styles.tabList}>
                <TabTrigger name="home" href="/(tabs)" asChild>
                    <TabButton icon="house.fill" />
                </TabTrigger>
                <TabTrigger name="explore" href="/(tabs)/explore" asChild>
                    <TabButton icon="paperplane.fill" />
                </TabTrigger>
            </TabList>
        </Tabs>
    )
}

const styles = StyleSheet.create({
    floatingTabContainer: {
        position: "absolute",
        bottom: 30,
        left: 20,
        right: 20,
        alignItems: "center",
    },
    tabList: {
        position: "absolute",
        bottom: 24,
        alignSelf: "center",
        flexDirection: "row",
        backgroundColor: "#212528",
        borderRadius: 50,
        padding: 8,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.25,
        shadowRadius: 8,
        elevation: 8,
    },
    tabButton: {
        padding: 12,
        width: 72,
        borderRadius: 50,
        alignItems: "center",
        justifyContent: "center",
        minWidth: 44,
        minHeight: 44,
    },
    activeTabButton: {
        backgroundColor: "white",
    },
})
