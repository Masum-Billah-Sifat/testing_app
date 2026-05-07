// import { Stack } from "expo-router";

// export default function RootLayout() {
//   return (
//     <Stack>
//       <Stack.Screen
//         name="index"
//         options={{
//           headerShown: false,
//         }}
//       />

//       <Stack.Screen
//         name="login"
//         options={{
//           title: "Login",
//         }}
//       />

//       <Stack.Screen
//         name="(tabs)"
//         options={{
//           headerShown: false,
//         }}
//       />

//       <Stack.Screen
//         name="request/[id]"
//         options={{
//           title: "Request Details",
//         }}
//       />
//     </Stack>
//   );
// }

import { Stack } from "expo-router";
import { AuthProvider } from "../src/context/AuthContext";

export default function RootLayout() {
  return (
    <AuthProvider>
      <Stack>
        <Stack.Screen
          name="index"
          options={{
            headerShown: false,
          }}
        />

        <Stack.Screen
          name="login"
          options={{
            title: "Login",
          }}
        />

        <Stack.Screen
          name="(tabs)"
          options={{
            headerShown: false,
          }}
        />

        <Stack.Screen
          name="request/[id]"
          options={{
            title: "Request Details",
          }}
        />
      </Stack>
    </AuthProvider>
  );
}
