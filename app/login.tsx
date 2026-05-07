// import { router } from "expo-router";
// import { useState } from "react";
// import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

// export default function LoginScreen() {
//   const [phone, setPhone] = useState("");

//   function handleLogin() {
//     router.replace("/feed");
//   }

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Login</Text>

//       <Text style={styles.label}>Phone number</Text>

//       <TextInput
//         style={styles.input}
//         placeholder="01XXXXXXXXX"
//         value={phone}
//         onChangeText={setPhone}
//         keyboardType="phone-pad"
//       />

//       <Pressable style={styles.button} onPress={handleLogin}>
//         <Text style={styles.buttonText}>Continue</Text>
//       </Pressable>

//       <Text style={styles.note}>
//         This is fake login for learning. Later we will connect real backend
//         auth.
//       </Text>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 24,
//     justifyContent: "center",
//     backgroundColor: "#ffffff",
//   },
//   title: {
//     fontSize: 30,
//     fontWeight: "800",
//     marginBottom: 28,
//   },
//   label: {
//     fontSize: 14,
//     fontWeight: "600",
//     marginBottom: 8,
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: "#d1d5db",
//     borderRadius: 12,
//     padding: 14,
//     fontSize: 16,
//     marginBottom: 16,
//   },
//   button: {
//     backgroundColor: "#111827",
//     paddingVertical: 14,
//     borderRadius: 12,
//     alignItems: "center",
//   },
//   buttonText: {
//     color: "#ffffff",
//     fontWeight: "700",
//     fontSize: 16,
//   },
//   note: {
//     color: "#6b7280",
//     fontSize: 13,
//     marginTop: 18,
//     lineHeight: 20,
//   },
// });

import { Redirect, router } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useAuth } from "../src/context/AuthContext";

export default function LoginScreen() {
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { user, loading, login } = useAuth();

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" />
        <Text style={styles.loadingText}>Checking login...</Text>
      </View>
    );
  }

  if (user) {
    return <Redirect href="/feed" />;
  }

  async function handleLogin() {
    const cleanPhone = phone.trim();

    if (!cleanPhone) {
      Alert.alert(
        "Phone required",
        "Please enter any phone number for demo login.",
      );
      return;
    }

    setSubmitting(true);
    await login(cleanPhone);
    setSubmitting(false);

    router.replace("/feed");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      <Text style={styles.label}>Phone number</Text>

      <TextInput
        style={styles.input}
        placeholder="01XXXXXXXXX"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
      />

      <Pressable
        style={[styles.button, submitting && styles.buttonDisabled]}
        onPress={handleLogin}
        disabled={submitting}
      >
        <Text style={styles.buttonText}>
          {submitting ? "Logging in..." : "Continue"}
        </Text>
      </Pressable>

      <Text style={styles.note}>
        This is fake login for learning. Later this will call a real backend
        login API and save tokens.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
    backgroundColor: "#ffffff",
  },
  loadingText: {
    marginTop: 12,
    fontSize: 15,
    color: "#6b7280",
    textAlign: "center",
  },
  title: {
    fontSize: 30,
    fontWeight: "800",
    marginBottom: 28,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    marginBottom: 16,
  },
  button: {
    backgroundColor: "#111827",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 16,
  },
  note: {
    color: "#6b7280",
    fontSize: 13,
    marginTop: 18,
    lineHeight: 20,
  },
});
