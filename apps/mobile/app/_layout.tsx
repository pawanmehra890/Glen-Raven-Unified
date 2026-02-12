import { ThemeProvider, useTheme } from '@glen-raven/ui/themes';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { fetchEnvironmentToken } from '@glen-raven/shared';

const queryClient = new QueryClient();

export const unstable_settings = {
  initialRouteName: 'login',
};

function RootLayout() {
  useEffect(() => {
    // Fire and forget environment token fetch
    console.log('[Mobile] Fetching environment token...');
    fetchEnvironmentToken()
      .then(() =>
        console.log('[Mobile] Environment token fetched successfully')
      )
      .catch(err =>
        console.error('[Mobile] Failed to fetch environment token:', err)
      );
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <RootLayoutNav />
      </ThemeProvider>
    </QueryClientProvider>
  );
}

function RootLayoutNav() {
  const { mode } = useTheme();

  return (
    <>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="splash" />
        <Stack.Screen name="login" />
        <Stack.Screen name="index" />
        <Stack.Screen name="forgotpassword" />
        <Stack.Screen name="companydetails" />
        <Stack.Screen name="editcompanydetails" />
        <Stack.Screen name="mylist" />
        <Stack.Screen name="security" />
        <Stack.Screen name="apppreference" />
        <Stack.Screen name="customercare" />
        <Stack.Screen name="termsandconditions" />
        <Stack.Screen name="policies" />
        <Stack.Screen name="chatwithus" />
        <Stack.Screen name="paymentmethods" />
        <Stack.Screen name="addcard" />
        <Stack.Screen name="profile" />
        <Stack.Screen name="profiledetails" />
        <Stack.Screen name="editprofile" />
        <Stack.Screen name="quickorder" />
        <Stack.Screen name="productdetails" />
        <Stack.Screen name="shopproduct" />
        <Stack.Screen name="materialproduct" />
        <Stack.Screen name="orders" />
        <Stack.Screen name="orderdetails" />
        <Stack.Screen name="addaddress" />
        <Stack.Screen name="fabricView" />
        <Stack.Screen name="searchproduct" />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
      <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />
    </>
  );
}

export default RootLayout;
