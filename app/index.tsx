// import { router } from "expo-router";
// import { Pressable, StyleSheet, Text, View } from "react-native";

// export default function WelcomeScreen() {
//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Mini Tutor App</Text>

//       <Text style={styles.subtitle}>
//         Learn mobile routing, tabs, screens, and API-style data with Expo React
//         Native.
//       </Text>

//       <Pressable style={styles.button} onPress={() => router.push("/login")}>
//         <Text style={styles.buttonText}>Get Started</Text>
//       </Pressable>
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
//     fontSize: 32,
//     fontWeight: "800",
//     marginBottom: 12,
//   },
//   subtitle: {
//     fontSize: 16,
//     color: "#555",
//     lineHeight: 24,
//     marginBottom: 32,
//   },
//   button: {
//     backgroundColor: "#111827",
//     paddingVertical: 14,
//     borderRadius: 12,
//     alignItems: "center",
//   },
//   buttonText: {
//     color: "#ffffff",
//     fontSize: 16,
//     fontWeight: "700",
//   },
// });

import { Redirect, router } from "expo-router";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useAuth } from "../src/context/AuthContext";

export default function WelcomeScreen() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" />
        <Text style={styles.loadingText}>Starting app...</Text>
      </View>
    );
  }

  if (user) {
    return <Redirect href="/feed" />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mini Tutor App</Text>

      <Text style={styles.subtitle}>
        Learn mobile routing, tabs, screens, API calls, and auth state with Expo
        React Native.
      </Text>

      <Pressable style={styles.button} onPress={() => router.push("/login")}>
        <Text style={styles.buttonText}>Get Started</Text>
      </Pressable>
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
    fontSize: 32,
    fontWeight: "800",
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: "#555",
    lineHeight: 24,
    marginBottom: 32,
  },
  button: {
    backgroundColor: "#111827",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
  },
});
