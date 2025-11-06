import { router } from "expo-router"
import { useState } from "react"
import {
    Alert,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native"

export default function RegisterScreen() {
    const [fullName, setFullName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const handleRegister = () => {
        if (!fullName || !email || !password) {
            Alert.alert("Error", "Please fill in all fields")
            return
        }

        // Navigate to age onboarding screen
        router.push("/onboarding/age")
    }

    const handleBack = () => {
        router.back()
    }

    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>Get Started</Text>

                <View style={styles.form}>
                    <View style={styles.inputContainer}>
                        <Text style={styles.label}>Full Name</Text>
                        <TextInput
                            style={styles.input}
                            value={fullName}
                            onChangeText={setFullName}
                            placeholder="Enter your full name"
                            autoCapitalize="words"
                        />
                    </View>

                    <View style={styles.inputContainer}>
                        <Text style={styles.label}>Email</Text>
                        <TextInput
                            style={styles.input}
                            value={email}
                            onChangeText={setEmail}
                            placeholder="Enter your email"
                            keyboardType="email-address"
                            autoCapitalize="none"
                        />
                    </View>

                    <View style={styles.inputContainer}>
                        <Text style={styles.label}>Password</Text>
                        <TextInput
                            style={styles.input}
                            value={password}
                            onChangeText={setPassword}
                            placeholder="Create a password"
                            secureTextEntry
                        />
                    </View>
                </View>

                <TouchableOpacity
                    style={styles.registerButton}
                    onPress={handleRegister}
                >
                    <Text style={styles.registerButtonText}>Continue</Text>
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
        alignItems: "flex-start",
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#212528",
        marginBottom: 40,
    },
    form: {
        width: "100%",
        maxWidth: 320,
        gap: 24,
        marginBottom: 40,
    },
    inputContainer: {
        gap: 8,
    },
    label: {
        fontSize: 16,
        fontWeight: "600",
        color: "#212528",
    },
    input: {
        backgroundColor: "white",
        borderWidth: 1,
        borderColor: "#E9ECEF",
        borderRadius: 8,
        paddingVertical: 12,
        paddingHorizontal: 16,
        fontSize: 14,
    },
    registerButton: {
        backgroundColor: "#212528",
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 8,
        width: "100%",
        maxWidth: 320,
        alignItems: "center",
        marginBottom: 16,
    },
    registerButtonText: {
        color: "white",
        fontSize: 14,
        fontWeight: "600",
    },
    backButton: {
        paddingVertical: 12,
        paddingHorizontal: 0,
    },
    backButtonText: {
        color: "#212528",
        fontSize: 14,
        fontWeight: "500",
    },
})
