import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Platform,
  PermissionsAndroid
} from 'react-native';
import { check, request, PERMISSIONS, RESULTS } from 'react-native-permissions';
import { Linking } from 'react-native';

const GooglePayOpener = () => {
  const GOOGLE_PAY_PACKAGE = 'com.google.android.apps.walletnfcrel';

  // Check if app can be opened
  const checkGooglePayAvailability = async () => {
    try {
      const url = `intent://launch/#Intent;package=${GOOGLE_PACKAGE};end`;
      const supported = await Linking.canOpenURL(url);
      return supported;
    } catch (error) {
      console.log('Error checking availability:', error);
      return false;
    }
  };

  // Open Google Pay function
  const openGooglePay = async () => {
    try {
      console.log('Attempting to open Google Pay...');

      // Method 1: Direct intent for Android
      if (Platform.OS === 'android') {
        const intentUrl = `intent://launch/#Intent;package=${GOOGLE_PAY_PACKAGE};scheme=upi;end`;
        
        // Try to open Google Pay directly
        const canOpen = await Linking.canOpenURL(intentUrl);
        
        if (canOpen) {
          await Linking.openURL(intentUrl);
          console.log('Google Pay opened successfully');
        } else {
          // Method 2: Alternative approach
          const alternativeUrl = `intent://pay/#Intent;package=${GOOGLE_PAY_PACKAGE};end`;
          await Linking.openURL(alternativeUrl);
        }
      } else {
        // iOS approach
        await Linking.openURL('googlepay://');
      }
    } catch (error) {
      console.error('Error opening Google Pay:', error);
      
      // Fallback: Open Play Store/App Store
      openStoreFallback();
    }
  };

  // Fallback to app store
  const openStoreFallback = async () => {
    try {
      if (Platform.OS === 'android') {
        await Linking.openURL(`market://details?id=${GOOGLE_PAY_PACKAGE}`);
      } else {
        await Linking.openURL('https://apps.apple.com/app/google-pay/id1193357041');
      }
    } catch (storeError) {
      // Final fallback: Web URL
      await Linking.openURL('https://pay.google.com');
    }
  };

  // Request necessary permissions
  const requestPermissions = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          {
            title: 'App Permissions',
            message: 'This app needs permissions to function properly',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          }
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } catch (err) {
        console.warn(err);
        return false;
      }
    }
    return true;
  };

  // Handle button press
  const handleOpenGooglePay = async () => {
    const hasPermissions = await requestPermissions();
    if (hasPermissions) {
      await openGooglePay();
    } else {
      Alert.alert('Permission Required', 'Please grant permissions to continue');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Google Pay Opener</Text>
      <Text style={styles.subtitle}>
        One-tap solution to open Google Pay quickly
      </Text>
      
      <TouchableOpacity 
        style={styles.button}
        onPress={handleOpenGooglePay}
      >
        <Text style={styles.buttonText}>Open Google Pay</Text>
      </TouchableOpacity>

      <View style={styles.featureList}>
        <Text style={styles.featureTitle}>Features:</Text>
        <Text style={styles.feature}>• One-tap Google Pay access</Text>
        <Text style={styles.feature}>• Automatic fallback options</Text>
        <Text style={styles.feature}>• Works offline</Text>
        <Text style={styles.feature}>• Secure and fast</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 40,
    textAlign: 'center',
    lineHeight: 22,
  },
  button: {
    backgroundColor: '#4285f4',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  featureList: {
    marginTop: 40,
    alignSelf: 'stretch',
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  feature: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
    lineHeight: 20,
  },
});

export default GooglePayOpener;