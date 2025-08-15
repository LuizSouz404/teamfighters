import { Oswald_400Regular, useFonts } from '@expo-google-fonts/oswald';
import { SplashScreen, Stack } from 'expo-router';
import { useEffect } from 'react';
import { StatusBar } from 'react-native';

export default function RootLayout() {
  const [loaded, error] = useFonts({
    Oswald_400Regular,
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return (
    <>
        <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />
    
        <Stack
        screenOptions={{
            headerTransparent: true,
        }}>
        </Stack>
    </>
  );
}
