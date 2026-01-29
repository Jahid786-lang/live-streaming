import { StatusBar } from "react-native";
import { setupLiveKit } from "./livekit/setupLiveKit";
import AppNavigator from "./navigation/AppNavigator";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
export default function App() {
  const queryClient = new QueryClient();
  setupLiveKit();
  return (
    <>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />
      <QueryClientProvider client={queryClient}>
      <AppNavigator />
      </QueryClientProvider>
    {/* <SafeAreaView style={{ flex: 1, backgroundColor: 'transparent' }}> */}
    {/* </SafeAreaView> */}
    </>
  );
}
