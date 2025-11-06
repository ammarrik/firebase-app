import React, { useState } from "react"
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

import { Collapsible } from "@/components/collapsible"
import { ThemedText } from "@/components/themed-text"
import { ThemedView } from "@/components/themed-view"
import { IconSymbol } from "@/components/ui/icon-symbol"

interface WorkoutItem {
    id: string
    name: string
    reps: number
    unit: "reps" | "seconds"
    completed: boolean
}

interface FoodItem {
    id: string
    name: string
    calories: number
    image: string
}

const mockWorkouts: WorkoutItem[] = [
    { id: "1", name: "Push-ups", reps: 20, unit: "reps", completed: true },
    { id: "2", name: "Squats", reps: 30, unit: "reps", completed: true },
    { id: "3", name: "Plank", reps: 60, unit: "seconds", completed: true },
    { id: "4", name: "Lunges", reps: 15, unit: "reps", completed: true },
    { id: "5", name: "Burpees", reps: 10, unit: "reps", completed: true },
]

const mockFoods: FoodItem[] = [
    { id: "1", name: "Grilled Chicken Breast", calories: 285, image: "🍗" },
    { id: "2", name: "Brown Rice Bowl", calories: 216, image: "🍚" },
    { id: "3", name: "Mixed Green Salad", calories: 65, image: "🥗" },
    { id: "4", name: "Greek Yogurt", calories: 130, image: "🥛" },
    { id: "5", name: "Banana", calories: 105, image: "🍌" },
    { id: "6", name: "Almonds (28g)", calories: 162, image: "🥜" },
]

export default function HomeScreen() {
    const [workouts, setWorkouts] = useState<WorkoutItem[]>(mockWorkouts)

    const toggleWorkout = (id: string) => {
        setWorkouts((prev) =>
            prev.map((workout) =>
                workout.id === id
                    ? { ...workout, completed: !workout.completed }
                    : workout
            )
        )
    }

    const completedWorkouts = workouts.filter((w) => w.completed).length
    const totalWorkouts = workouts.length
    const remainingWorkouts = totalWorkouts - completedWorkouts

    const totalCaloriesConsumed = mockFoods.reduce(
        (sum, food) => sum + food.calories,
        0
    )
    const dailyCalorieGoal = 2000
    const calorieProgress = (totalCaloriesConsumed / dailyCalorieGoal) * 100

    // Normalize any stale workout items (e.g., from HMR) to guarantee reps and unit exist
    React.useEffect(() => {
        setWorkouts((prev) =>
            prev.map((w) => {
                const fallback = mockWorkouts.find(
                    (m) => m.id === w.id || m.name === w.name
                )
                return {
                    ...w,
                    reps:
                        typeof w.reps === "number"
                            ? w.reps
                            : fallback?.reps ?? 0,
                    unit:
                        (w as any).unit ??
                        fallback?.unit ??
                        (w.name === "Plank" ? "seconds" : "reps"),
                } as WorkoutItem
            })
        )
    }, [])

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Progress Cards Row */}
                <View style={styles.cardsRow}>
                    {/* Calories Progress Card */}
                    <ThemedView style={styles.card}>
                        <View style={styles.cardHeader}>
                            <IconSymbol
                                name="flame.fill"
                                size={24}
                                color="#16A34A"
                            />
                            <ThemedText
                                type="defaultSemiBold"
                                style={styles.cardTitle}
                            >
                                Calories
                            </ThemedText>
                        </View>
                        <ThemedText type="subtitle" style={styles.cardValue}>
                            {totalCaloriesConsumed.toLocaleString()}
                        </ThemedText>
                        <ThemedText style={styles.cardSubtext}>
                            of {dailyCalorieGoal.toLocaleString()} daily goal
                        </ThemedText>
                        <View style={styles.progressBar}>
                            <View
                                style={[
                                    styles.progressFill,
                                    {
                                        width: `${Math.min(
                                            calorieProgress,
                                            100
                                        )}%`,
                                    },
                                ]}
                            />
                        </View>
                        <ThemedText style={styles.progressText}>
                            {calorieProgress.toFixed(0)}% complete
                        </ThemedText>
                    </ThemedView>

                    {/* Workouts Left Card */}
                    <ThemedView style={styles.card}>
                        <View style={styles.cardHeader}>
                            <IconSymbol
                                name="figure.run"
                                size={24}
                                color="#EF4444"
                            />
                            <ThemedText
                                type="defaultSemiBold"
                                style={styles.cardTitle}
                            >
                                Workouts
                            </ThemedText>
                        </View>
                        <ThemedText type="subtitle" style={styles.cardValue}>
                            {remainingWorkouts}
                        </ThemedText>
                        <ThemedText style={styles.cardSubtext}>
                            left today
                        </ThemedText>
                        <View style={styles.progressBar}>
                            <View
                                style={[
                                    styles.progressFill,
                                    {
                                        width: `${Math.min(
                                            (completedWorkouts /
                                                totalWorkouts) *
                                                100,
                                            100
                                        )}%`,
                                        backgroundColor: "#EF4444",
                                    },
                                ]}
                            />
                        </View>
                        <ThemedText style={styles.progressText}>
                            {completedWorkouts}/{totalWorkouts} completed
                        </ThemedText>
                    </ThemedView>
                </View>

                {/* Workout Accordion */}
                <ThemedView style={styles.section}>
                    <Collapsible title="Today's Workout Plan">
                        <View style={styles.workoutList}>
                            {workouts.map((workout) => (
                                <TouchableOpacity
                                    key={workout.id}
                                    style={styles.workoutItem}
                                    onPress={() => toggleWorkout(workout.id)}
                                >
                                    <View
                                        style={[
                                            styles.checkbox,
                                            workout.completed &&
                                                styles.checkboxChecked,
                                        ]}
                                    >
                                        {workout.completed && (
                                            <IconSymbol
                                                name="checkmark"
                                                size={12}
                                                color="#FFFFFF"
                                            />
                                        )}
                                    </View>
                                    <View style={{ flex: 1 }}>
                                        <ThemedText
                                            style={[
                                                styles.workoutText,
                                                workout.completed &&
                                                    styles.completedWorkout,
                                            ]}
                                        >
                                            {workout.name}
                                        </ThemedText>
                                        <ThemedText
                                            style={styles.foodCalories}
                                        >{`${
                                            typeof workout.reps === "number"
                                                ? workout.reps
                                                : 0
                                        } ${
                                            workout.unit ??
                                            (workout.name === "Plank"
                                                ? "seconds"
                                                : "reps")
                                        }`}</ThemedText>
                                    </View>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </Collapsible>
                </ThemedView>

                {/* Food Accordion */}
                <ThemedView style={styles.section}>
                    <Collapsible title="Today's Meal">
                        <View style={styles.foodList}>
                            {mockFoods.map((food) => (
                                <View key={food.id} style={styles.foodItem}>
                                    <View style={styles.foodImageContainer}>
                                        <ThemedText style={styles.foodEmoji}>
                                            {food.image}
                                        </ThemedText>
                                    </View>
                                    <View style={styles.foodInfo}>
                                        <ThemedText
                                            type="defaultSemiBold"
                                            style={styles.foodName}
                                        >
                                            {food.name}
                                        </ThemedText>
                                        <ThemedText style={styles.foodCalories}>
                                            {food.calories} calories
                                        </ThemedText>
                                    </View>
                                </View>
                            ))}
                        </View>
                    </Collapsible>
                </ThemedView>
            </ScrollView>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F4F6F8",
    },
    scrollContent: {
        padding: 16,
    },
    cardsRow: {
        flexDirection: "row",
        gap: 12,
        marginBottom: 24,
    },
    card: {
        flex: 1,
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: "#E9ECEF",
    },
    cardHeader: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        marginBottom: 12,
    },
    cardTitle: {
        fontSize: 14,
        color: "#6B7280",
    },
    cardValue: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#212528",
        marginBottom: 4,
    },
    cardSubtext: {
        fontSize: 12,
        color: "#9CA3AF",
        marginBottom: 12,
    },
    progressBar: {
        height: 6,
        backgroundColor: "#E5E7EB",
        borderRadius: 3,
        marginBottom: 8,
        overflow: "hidden",
    },
    progressFill: {
        height: "100%",
        backgroundColor: "#16A34A",
        borderRadius: 3,
    },
    progressText: {
        fontSize: 12,
        color: "#6B7280",
        textAlign: "center",
    },
    workoutProgress: {
        marginTop: 8,
    },
    section: {
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: "#E9ECEF",
    },
    workoutList: {
        gap: 8,
        paddingTop: 8,
    },
    workoutItem: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        paddingVertical: 6,
    },
    checkbox: {
        width: 20,
        height: 20,
        borderRadius: 999,
        borderWidth: 2,
        borderColor: "#212528",
        backgroundColor: "transparent",
        alignItems: "center",
        justifyContent: "center",
    },
    checkboxChecked: {
        backgroundColor: "#212528",
        borderColor: "#212528",
    },
    workoutText: {
        flex: 1,
        fontSize: 16,
        color: "#374151",
    },
    completedWorkout: {
        textDecorationLine: "line-through",
        color: "#9CA3AF",
    },
    foodList: {
        gap: 16,
        paddingTop: 8,
    },
    foodItem: {
        flexDirection: "row",
        alignItems: "center",
        gap: 16,
    },
    foodImageContainer: {
        width: 48,
        height: 48,
        borderRadius: 12,
        backgroundColor: "#F3F4F6",
        alignItems: "center",
        justifyContent: "center",
    },
    foodEmoji: {
        fontSize: 20,
    },
    foodInfo: {
        flex: 1,
    },
    foodName: {
        fontSize: 16,
        color: "#212528",
        marginBottom: 2,
    },
    foodCalories: {
        fontSize: 14,
        color: "#6B7280",
    },
})
