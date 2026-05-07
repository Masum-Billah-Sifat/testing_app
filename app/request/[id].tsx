// // import { useLocalSearchParams } from "expo-router";
// // import { StyleSheet, Text, View } from "react-native";
// // import { mockRequests } from "../../src/data/mockRequests";

// // export default function RequestDetailsScreen() {
// //   const { id } = useLocalSearchParams();

// //   const request = mockRequests.find((item) => item.id === id);

// //   if (!request) {
// //     return (
// //       <View style={styles.container}>
// //         <Text style={styles.title}>Request not found</Text>
// //       </View>
// //     );
// //   }

// //   return (
// //     <View style={styles.container}>
// //       <Text style={styles.title}>{request.subject} Tutor Needed</Text>

// //       <View style={styles.card}>
// //         <Text style={styles.label}>Class</Text>
// //         <Text style={styles.value}>{request.studentClass}</Text>

// //         <Text style={styles.label}>Location</Text>
// //         <Text style={styles.value}>{request.location}</Text>

// //         <Text style={styles.label}>Salary</Text>
// //         <Text style={styles.value}>{request.salary}</Text>

// //         <Text style={styles.label}>Mode</Text>
// //         <Text style={styles.value}>{request.mode}</Text>

// //         <Text style={styles.label}>Description</Text>
// //         <Text style={styles.value}>{request.description}</Text>
// //       </View>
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
// //   card: {
// //     padding: 16,
// //     borderRadius: 16,
// //     backgroundColor: "#f3f4f6",
// //   },
// //   label: {
// //     fontSize: 13,
// //     fontWeight: "700",
// //     color: "#6b7280",
// //     marginTop: 12,
// //   },
// //   value: {
// //     fontSize: 16,
// //     color: "#111827",
// //     marginTop: 4,
// //   },
// // });

// import { useLocalSearchParams } from "expo-router";
// import { useEffect, useState } from "react";
// import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
// import { getTutorRequestById } from "../../src/api/tutorRequests";
// import type { TutorRequest } from "../../src/types/tutor";

// export default function RequestDetailsScreen() {
//   const { id } = useLocalSearchParams<{ id?: string }>();

//   const [request, setRequest] = useState<TutorRequest | null>(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     async function loadRequest() {
//       if (!id) {
//         setLoading(false);
//         return;
//       }

//       setLoading(true);
//       const data = await getTutorRequestById(id);
//       setRequest(data);
//       setLoading(false);
//     }

//     loadRequest();
//   }, [id]);

//   if (loading) {
//     return (
//       <View style={styles.center}>
//         <ActivityIndicator size="large" />
//         <Text style={styles.loadingText}>Loading request details...</Text>
//       </View>
//     );
//   }

//   if (!request) {
//     return (
//       <View style={styles.container}>
//         <Text style={styles.title}>Request not found</Text>
//       </View>
//     );
//   }

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>{request.subject} Tutor Needed</Text>

//       <View style={styles.card}>
//         <InfoItem label="Class" value={request.studentClass} />
//         <InfoItem label="Location" value={request.location} />
//         <InfoItem label="Salary" value={request.salary} />
//         <InfoItem label="Mode" value={request.mode} />
//         <InfoItem label="Description" value={request.description} />
//       </View>
//     </View>
//   );
// }

// function InfoItem({ label, value }: { label: string; value: string }) {
//   return (
//     <View style={styles.infoItem}>
//       <Text style={styles.label}>{label}</Text>
//       <Text style={styles.value}>{value}</Text>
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
//     padding: 18,
//     justifyContent: "center",
//     alignItems: "center",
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
//   card: {
//     padding: 16,
//     borderRadius: 16,
//     backgroundColor: "#f3f4f6",
//   },
//   infoItem: {
//     marginBottom: 14,
//   },
//   label: {
//     fontSize: 13,
//     fontWeight: "700",
//     color: "#6b7280",
//     marginBottom: 4,
//   },
//   value: {
//     fontSize: 16,
//     color: "#111827",
//     lineHeight: 22,
//   },
// });

import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { getTutorRequestById } from "../../src/api/tutorRequests";
import type { TutorRequest } from "../../src/types/tutor";
import { getErrorMessage } from "../../src/utils/errors";

export default function RequestDetailsScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();

  const [request, setRequest] = useState<TutorRequest | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function loadRequest() {
    if (!id) {
      setErrorMessage("Missing request ID.");
      setLoading(false);
      return;
    }

    try {
      setErrorMessage(null);

      const data = await getTutorRequestById(id);

      setRequest(data);
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadRequest();
  }, [id]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={styles.loadingText}>Loading request details...</Text>
      </View>
    );
  }

  if (errorMessage) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorTitle}>Could not load request</Text>
        <Text style={styles.errorText}>{errorMessage}</Text>

        <Pressable style={styles.retryButton} onPress={loadRequest}>
          <Text style={styles.retryButtonText}>Try Again</Text>
        </Pressable>
      </View>
    );
  }

  if (!request) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Request not found</Text>
        <Text style={styles.mutedText}>
          This tutor request may have been removed or archived.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{request.subject} Tutor Needed</Text>

      <View style={styles.card}>
        <InfoItem label="Class" value={request.studentClass} />
        <InfoItem label="Location" value={request.location} />
        <InfoItem label="Salary" value={request.salary} />
        <InfoItem label="Mode" value={request.mode} />
        <InfoItem label="Description" value={request.description} />
      </View>
    </View>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoItem}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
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
    padding: 24,
    justifyContent: "center",
    alignItems: "center",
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
  mutedText: {
    fontSize: 15,
    color: "#6b7280",
    lineHeight: 22,
  },
  card: {
    padding: 16,
    borderRadius: 16,
    backgroundColor: "#f3f4f6",
  },
  infoItem: {
    marginBottom: 14,
  },
  label: {
    fontSize: 13,
    fontWeight: "700",
    color: "#6b7280",
    marginBottom: 4,
  },
  value: {
    fontSize: 16,
    color: "#111827",
    lineHeight: 22,
  },
});
