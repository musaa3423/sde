import React from 'react';
import { Provider as PaperProvider } from 'react-native-paper';
import { I18nManager } from 'react-native';
import AppNavigator from './src/navigation/AppNavigator';

// تفعيل دعم اللغة العربية والاتجاه من اليمين إلى اليسار
I18nManager.allowRTL(true);
I18nManager.forceRTL(true);

const theme = {
  colors: {
    primary: '#6200ee',
    accent: '#03dac4',
    background: '#f6f6f6',
    surface: '#ffffff',
    error: '#B00020',
    text: '#000000',
    onSurface: '#000000',
    disabled: '#000000',
    placeholder: '#000000',
    backdrop: '#000000',
    notification: '#f50057',
  },
};

export default function App() {
  return (
    <PaperProvider theme={theme}>
      <AppNavigator />
    </PaperProvider>
  );
}