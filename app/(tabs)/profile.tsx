// import { router } from "expo-router";
// import { Pressable, StyleSheet, Text, View } from "react-native";

// export default function ProfileScreen() {
//   function handleLogout() {
//     router.replace("/");
//   }

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Profile</Text>

//       <View style={styles.card}>
//         <Text style={styles.name}>Demo Tutor</Text>
//         <Text style={styles.text}>Role: Tutor</Text>
//         <Text style={styles.text}>Location: Dhaka</Text>
//       </View>

//       <Pressable style={styles.button} onPress={handleLogout}>
//         <Text style={styles.buttonText}>Logout</Text>
//       </Pressable>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 18,
//     backgroundColor: "#ffffff",
//   },
//   title: {
//     fontSize: 26,
//     fontWeight: "800",
//     marginBottom: 16,
//   },
//   card: {
//     padding: 16,
//     borderRadius: 16,
//     backgroundColor: "#f3f4f6",
//     marginBottom: 20,
//   },
//   name: {
//     fontSize: 20,
//     fontWeight: "800",
//     marginBottom: 8,
//   },
//   text: {
//     fontSize: 15,
//     color: "#4b5563",
//     marginBottom: 4,
//   },
//   button: {
//     backgroundColor: "#ef4444",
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

import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useAuth } from "../../src/context/AuthContext";

export default function ProfileScreen() {
  const { user, logout } = useAuth();

  async function handleLogout() {
    await logout();
    router.replace("/");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>

      <View style={styles.card}>
        <Text style={styles.name}>{user?.name}</Text>
        <Text style={styles.text}>Role: {user?.role}</Text>
        <Text style={styles.text}>Phone: {user?.phone}</Text>
        <Text style={styles.text}>Location: Dhaka</Text>
      </View>

      <Pressable style={styles.button} onPress={handleLogout}>
        <Text style={styles.buttonText}>Logout</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 18,
    backgroundColor: "#ffffff",
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    marginBottom: 16,
  },
  card: {
    padding: 16,
    borderRadius: 16,
    backgroundColor: "#f3f4f6",
    marginBottom: 20,
  },
  name: {
    fontSize: 20,
    fontWeight: "800",
    marginBottom: 8,
  },
  text: {
    fontSize: 15,
    color: "#4b5563",
    marginBottom: 4,
  },
  button: {
    backgroundColor: "#ef4444",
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
