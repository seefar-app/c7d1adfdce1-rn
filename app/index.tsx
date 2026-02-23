import React, { useRef, useEffect } from 'react';
import { View, Text, Animated, Dimensions, ImageBackground, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '@/store/useAuthStore';

const { width, height } = Dimensions.get('window');

export default function SplashScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { isAuthenticated } = useAuthStore();

  const logoScale = useRef(new Animated.Value(0.5)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const titleSlide = useRef(new Animated.Value(40)).current;
  const titleOpacity = useRef(new Animated.Value(0)).current;
  const subtitleSlide = useRef(new Animated.Value(40)).current;
  const subtitleOpacity = useRef(new Animated.Value(0)).current;
  const buttonSlide = useRef(new Animated.Value(60)).current;
  const buttonOpacity = useRef(new Animated.Value(0)).current;
  const featuresOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.stagger(200, [
      Animated.parallel([
        Animated.spring(logoScale, { toValue: 1, friction: 4, useNativeDriver: true }),
        Animated.timing(logoOpacity, { toValue: 1, duration: 600, useNativeDriver: true }),
      ]),
      Animated.parallel([
        Animated.timing(titleSlide, { toValue: 0, duration: 500, useNativeDriver: true }),
        Animated.timing(titleOpacity, { toValue: 1, duration: 500, useNativeDriver: true }),
      ]),
      Animated.parallel([
        Animated.timing(subtitleSlide, { toValue: 0, duration: 500, useNativeDriver: true }),
        Animated.timing(subtitleOpacity, { toValue: 1, duration: 500, useNativeDriver: true }),
      ]),
      Animated.timing(featuresOpacity, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.parallel([
        Animated.timing(buttonSlide, { toValue: 0, duration: 500, useNativeDriver: true }),
        Animated.timing(buttonOpacity, { toValue: 1, duration: 500, useNativeDriver: true }),
      ]),
    ]).start();
  }, []);

  const handleGetStarted = () => {
    if (isAuthenticated) {
      router.replace('/(tabs)');
    } else {
      router.push('/(auth)/login');
    }
  };

  const features = [
    { icon: 'navigate', label: 'GPS Navigation' },
    { icon: 'cash-outline', label: 'Earn More' },
    { icon: 'shield-checkmark', label: 'Verified Jobs' },
  ];

  return (
    <ImageBackground
      source={{ uri: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200' }}
      style={{ flex: 1, width, height }}
      resizeMode="cover"
    >
      <LinearGradient
        colors={['rgba(180,83,9,0.3)', 'rgba(28,25,23,0.75)', 'rgba(28,25,23,0.95)']}
        locations={[0, 0.5, 1]}
        style={{ flex: 1, paddingTop: insets.top, paddingBottom: insets.bottom }}
      >
        <View style={{ flex: 1, justifyContent: 'space-between', paddingHorizontal: 28 }}>
          {/* Top Section */}
          <View style={{ alignItems: 'center', paddingTop: 60 }}>
            <Animated.View
              style={{
                opacity: logoOpacity,
                transform: [{ scale: logoScale }],
                width: 90,
                height: 90,
                borderRadius: 28,
                backgroundColor: 'rgba(217,119,6,0.9)',
                alignItems: 'center',
                justifyContent: 'center',
                shadowColor: '#d97706',
                shadowOffset: { width: 0, height: 8 },
                shadowOpacity: 0.5,
                shadowRadius: 20,
                elevation: 15,
              }}
            >
              <Ionicons name="cube" size={46} color="#ffffff" />
            </Animated.View>
          </View>

          {/* Middle Section */}
          <View style={{ alignItems: 'center' }}>
            <Animated.Text
              style={{
                opacity: titleOpacity,
                transform: [{ translateY: titleSlide }],
                color: '#ffffff',
                fontSize: 42,
                fontWeight: '800',
                textAlign: 'center',
                lineHeight: 48,
              }}
            >
              HaulPro{'\n'}
              <Text style={{ color: '#fbbf24' }}>Driver</Text>
            </Animated.Text>
            <Animated.Text
              style={{
                opacity: subtitleOpacity,
                transform: [{ translateY: subtitleSlide }],
                color: 'rgba(255,255,255,0.75)',
                fontSize: 17,
                textAlign: 'center',
                marginTop: 12,
                lineHeight: 24,
              }}
            >
              Deliver construction materials.{'\n'}Build your earnings.
            </Animated.Text>

            <Animated.View
              style={{
                opacity: featuresOpacity,
                flexDirection: 'row',
                marginTop: 36,
                gap: 24,
              }}
            >
              {features.map((f) => (
                <View key={f.label} style={{ alignItems: 'center', gap: 8 }}>
                  <View
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: 16,
                      backgroundColor: 'rgba(251,191,36,0.15)',
                      borderWidth: 1,
                      borderColor: 'rgba(251,191,36,0.3)',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Ionicons name={f.icon as any} size={24} color="#fbbf24" />
                  </View>
                  <Text style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12, fontWeight: '600' }}>{f.label}</Text>
                </View>
              ))}
            </Animated.View>
          </View>

          {/* Bottom Section */}
          <Animated.View style={{ opacity: buttonOpacity, transform: [{ translateY: buttonSlide }], paddingBottom: 20 }}>
            <Pressable
              onPress={handleGetStarted}
              style={{
                height: 60,
                borderRadius: 20,
                overflow: 'hidden',
              }}
            >
              <LinearGradient
                colors={['#d97706', '#f59e0b', '#fbbf24']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={{
                  flex: 1,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                }}
              >
                <Text style={{ color: '#ffffff', fontSize: 18, fontWeight: '800' }}>Get Started</Text>
                <Ionicons name="arrow-forward" size={22} color="#ffffff" />
              </LinearGradient>
            </Pressable>

            <Text style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, textAlign: 'center', marginTop: 16 }}>
              By continuing, you agree to our Terms of Service
            </Text>
          </Animated.View>
        </View>
      </LinearGradient>
    </ImageBackground>
  );
}