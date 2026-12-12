import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

// Root layout: the first component Expo Router renders. Every screen is nested inside it.
export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: '#000' },
        }}
      />
    </>
  );
}
