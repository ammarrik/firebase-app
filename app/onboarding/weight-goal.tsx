import { router } from "expo-router"
import { useEffect, useRef, useState } from "react"
import {
    Alert,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native"

export default function WeightGoalScreen() {
    const [weightGoal, setWeightGoal] = useState("")
    const inputRef = useRef<TextInput>(null)

    const handleContinue = () => {
        if (
            !weightGoal ||
            isNaN(Number(weightGoal)) ||
            Number(weightGoal) < 20 ||
            Number(weightGoal) > 500
        ) {
            Alert.alert("Error", "Please enter a valid weight goal")
            return
        }

        // Navigate to the main app after completing onboarding
        router.replace("/(tabs)")
    }

    const handleBack = () => {
        router.back()
    }

    useEffect(() => {
        // Auto-focus the input when component mounts
        const timer = setTimeout(() => {
            inputRef.current?.focus()
        }, 100)

        return () => clearTimeout(timer)
    }, [])

    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>What&apos;s your weight goal?</Text>
                <Text style={styles.subtitle}>
                    We&apos;ll help you reach your target weight
                </Text>

                <View style={styles.inputContainer}>
                    <TextInput
                        ref={inputRef}
                        style={styles.input}
                        value={weightGoal}
                        onChangeText={setWeightGoal}
                        placeholder="0"
                        placeholderTextColor="#999"
                        keyboardType="numeric"
                        maxLength={3}
                        numberOfLines={1}
                        multiline
                    />
                    <Text style={styles.unit}>kg</Text>
                </View>

                <TouchableOpacity
                    style={styles.completeButton}
                    onPress={handleContinue}
                >
                    <Text style={styles.completeButtonText}>
                        Complete Setup
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.backButton}
                    onPress={handleBack}
                >
                    <Text style={styles.backButtonText}>Back</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "white",
        paddingTop: 60,
    },
    content: {
        flex: 1,
        paddingHorizontal: 32,
        alignItems: "center",
        justifyContent: "center",
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#212528",
        marginBottom: 8,
        textAlign: "center",
    },
    subtitle: {
        fontSize: 14,
        color: "#666",
        marginBottom: 40,
        textAlign: "center",
    },
    inputContainer: {
        alignItems: "center",
        marginBottom: 40,
        borderWidth: 1,
        borderColor: "#E9ECEF",
        borderRadius: 8,
        padding: 10,
    },
    input: {
        backgroundColor: "transparent",
        borderWidth: 0,
        paddingVertical: 8,
        paddingHorizontal: 16,
        fontSize: 32,
        fontWeight: "bold",
        textAlign: "center",
        width: 100,
        marginBottom: 8,
        color: "#212528",
    },
    unit: {
        fontSize: 16,
        color: "#666",
        fontWeight: "500",
    },
    completeButton: {
        backgroundColor: "#212528",
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 8,
        width: "100%",
        maxWidth: 320,
        alignItems: "center",
        marginBottom: 16,
    },
    completeButtonText: {
        color: "white",
        fontSize: 14,
        fontWeight: "600",
    },
    backButton: {
        paddingVertical: 8,
        paddingHorizontal: 0,
        alignSelf: "flex-start",
    },
    backButtonText: {
        color: "#212528",
        fontSize: 12,
        fontWeight: "500",
    },
})
