// // import { router } from "expo-router";
// // import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
// // import { mockRequests } from "../../src/data/mockRequests";

// // export default function FeedScreen() {
// //   return (
// //     <View style={styles.container}>
// //       <Text style={styles.title}>Tutor Requests</Text>

// //       <FlatList
// //         data={mockRequests}
// //         keyExtractor={(item) => item.id}
// //         contentContainerStyle={styles.list}
// //         renderItem={({ item }) => (
// //           <Pressable
// //             style={styles.card}
// //             onPress={() => router.push(`/request/${item.id}`)}
// //           >
// //             <Text style={styles.cardTitle}>{item.subject} Tutor Needed</Text>

// //             <Text style={styles.text}>{item.studentClass}</Text>
// //             <Text style={styles.text}>{item.location}</Text>
// //             <Text style={styles.salary}>{item.salary}</Text>
// //           </Pressable>
// //         )}
// //       />
// //     </View>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   container: {
// //     flex: 1,
// //     padding: 18,
// //     backgroundColor: "#ffffff",
// //   },
// //   title: {
// //     fontSize: 26,
// //     fontWeight: "800",
// //     marginBottom: 16,
// //   },
// //   list: {
// //     gap: 14,
// //   },
// //   card: {
// //     padding: 16,
// //     borderRadius: 16,
// //     backgroundColor: "#f3f4f6",
// //   },
// //   cardTitle: {
// //     fontSize: 18,
// //     fontWeight: "800",
// //     marginBottom: 8,
// //   },
// //   text: {
// //     fontSize: 14,
// //     color: "#4b5563",
// //     marginBottom: 4,
// //   },
// //   salary: {
// //     fontSize: 15,
// //     fontWeight: "700",
// //     marginTop: 6,
// //   },
// // });

// import { router } from "expo-router";
// import { useEffect, useState } from "react";
// import {
//     ActivityIndicator,
//     FlatList,
//     Pressable,
//     RefreshControl,
//     StyleSheet,
//     Text,
//     View,
// } from "react-native";
// import { getTutorRequests } from "../../src/api/tutorRequests";
// import type { TutorRequest } from "../../src/types/tutor";

// export default function FeedScreen() {
//   const [requests, setRequests] = useState<TutorRequest[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [refreshing, setRefreshing] = useState(false);

//   async function loadRequests() {
//     const data = await getTutorRequests();
//     setRequests(data);
//   }

//   async function handleRefresh() {
//     setRefreshing(true);
//     await loadRequests();
//     setRefreshing(false);
//   }

//   useEffect(() => {
//     async function run() {
//       setLoading(true);
//       await loadRequests();
//       setLoading(false);
//     }

//     run();
//   }, []);

//   if (loading) {
//     return (
//       <View style={styles.center}>
//         <ActivityIndicator size="large" />
//         <Text style={styles.loadingText}>Loading tutor requests...</Text>
//       </View>
//     );
//   }

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Tutor Requests</Text>

//       <FlatList
//         data={requests}
//         keyExtractor={(item) => item.id}
//         contentContainerStyle={styles.list}
//         refreshControl={
//           <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
//         }
//         renderItem={({ item }) => (
//           <Pressable
//             style={styles.card}
//             onPress={() => router.push(`/request/${item.id}`)}
//           >
//             <View style={styles.cardHeader}>
//               <Text style={styles.cardTitle}>{item.subject} Tutor Needed</Text>
//               <Text style={styles.badge}>{item.mode}</Text>
//             </View>

//             <Text style={styles.text}>{item.studentClass}</Text>
//             <Text style={styles.text}>{item.location}</Text>
//             <Text style={styles.salary}>{item.salary}</Text>
//           </Pressable>
//         )}
//         ListEmptyComponent={
//           <Text style={styles.emptyText}>No tutor requests found.</Text>
//         }
//       />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 18,
//     backgroundColor: "#ffffff",
//   },
//   center: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     padding: 18,
//     backgroundColor: "#ffffff",
//   },
//   loadingText: {
//     marginTop: 12,
//     fontSize: 15,
//     color: "#6b7280",
//   },
//   title: {
//     fontSize: 26,
//     fontWeight: "800",
//     marginBottom: 16,
//   },
//   list: {
//     gap: 14,
//     paddingBottom: 20,
//   },
//   card: {
//     padding: 16,
//     borderRadius: 16,
//     backgroundColor: "#f3f4f6",
//   },
//   cardHeader: {
//     gap: 8,
//     marginBottom: 8,
//   },
//   cardTitle: {
//     fontSize: 18,
//     fontWeight: "800",
//   },
//   badge: {
//     alignSelf: "flex-start",
//     backgroundColor: "#111827",
//     color: "#ffffff",
//     paddingHorizontal: 10,
//     paddingVertical: 4,
//     borderRadius: 999,
//     fontSize: 12,
//     fontWeight: "700",
//   },
//   text: {
//     fontSize: 14,
//     color: "#4b5563",
//     marginBottom: 4,
//   },
//   salary: {
//     fontSize: 15,
//     fontWeight: "700",
//     marginTop: 6,
//   },
//   emptyText: {
//     fontSize: 15,
//     color: "#6b7280",
//     textAlign: "center",
//     marginTop: 40,
//   },
// });

import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { getTutorRequests } from "../../src/api/tutorRequests";
import type { TutorRequest } from "../../src/types/tutor";
import { getErrorMessage } from "../../src/utils/errors";

export default function FeedScreen() {
  const [requests, setRequests] = useState<TutorRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function loadRequests() {
    try {
      setErrorMessage(null);

      const data = await getTutorRequests();

      setRequests(data);
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
    }
  }

  async function handleRefresh() {
    setRefreshing(true);
    await loadRequests();
    setRefreshing(false);
  }

  useEffect(() => {
    async function run() {
      setLoading(true);
      await loadRequests();
      setLoading(false);
    }

    run();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={styles.loadingText}>Loading tutor requests...</Text>
      </View>
    );
  }

  if (errorMessage) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorTitle}>Could not load feed</Text>
        <Text style={styles.errorText}>{errorMessage}</Text>

        <Pressable style={styles.retryButton} onPress={loadRequests}>
          <Text style={styles.retryButtonText}>Try Again</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tutor Requests</Text>

      <FlatList
        data={requests}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
        renderItem={({ item }) => (
          <Pressable
            style={styles.card}
            onPress={() => router.push(`/request/${item.id}`)}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>{item.subject} Tutor Needed</Text>
              <Text style={styles.badge}>{item.mode}</Text>
            </View>

            <Text style={styles.text}>{item.studentClass}</Text>
            <Text style={styles.text}>{item.location}</Text>
            <Text style={styles.salary}>{item.salary}</Text>
          </Pressable>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No tutor requests found.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 18,
    backgroundColor: "#ffffff",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    backgroundColor: "#ffffff",
  },
  loadingText: {
    marginTop: 12,
    fontSize: 15,
    color: "#6b7280",
  },
  errorTitle: {
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 8,
  },
  errorText: {
    fontSize: 15,
    color: "#6b7280",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 18,
  },
  retryButton: {
    backgroundColor: "#111827",
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 12,
  },
  retryButtonText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 15,
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    marginBottom: 16,
  },
  list: {
    gap: 14,
    paddingBottom: 20,
  },
  card: {
    padding: 16,
    borderRadius: 16,
    backgroundColor: "#f3f4f6",
  },
  cardHeader: {
    gap: 8,
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "800",
  },
  badge: {
    alignSelf: "flex-start",
    backgroundColor: "#111827",
    color: "#ffffff",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    fontSize: 12,
    fontWeight: "700",
  },
  text: {
    fontSize: 14,
    color: "#4b5563",
    marginBottom: 4,
  },
  salary: {
    fontSize: 15,
    fontWeight: "700",
    marginTop: 6,
  },
  emptyText: {
    fontSize: 15,
    color: "#6b7280",
    textAlign: "center",
    marginTop: 40,
  },
});
