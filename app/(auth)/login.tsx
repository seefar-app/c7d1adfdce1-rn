import React, { useState, useRef, useEffect } from 'react';
import { View, Text, Pressable, KeyboardAvoidingView, Platform, ScrollView, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useAuthStore } from '@/store/useAuthStore';

export default function LoginScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const { login, isLoading } = useAuthStore();
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const headerOpacity = useRef(new Animated.Value(0)).current;
  const formSlide = useRef(new Animated.Value(50)).current;
  const formOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.stagger(200, [
      Animated.timing(headerOpacity, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.parallel([
        Animated.timing(formSlide, { toValue: 0, duration: 500, useNativeDriver: true }),
        Animated.timing(formOpacity, { toValue: 1, duration: 500, useNativeDriver: true }),
      ]),
    ]).start();
  }, []);

  const handleLogin = async () => {
    await login(phone, password);
    router.push('/(auth)/verify-otp');
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled" bounces={false}>
          {/* Header */}
          <LinearGradient
            colors={['#d97706', '#f59e0b']}
            style={{ paddingTop: insets.top + 20, paddingBottom: 40, paddingHorizontal: 28 }}
          >
            <Animated.View style={{ opacity: headerOpacity }}>
              <Pressable onPress={() => router.back()} style={{ marginBottom: 24 }}>
                <View style={{ width: 42, height: 42, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' }}>
                  <Ionicons name="arrow-back" size={22} color="#fff" />
                </View>
              </Pressable>
              <Text style={{ color: '#ffffff', fontSize: 32, fontWeight: '800' }}>Welcome{'\n'}Back</Text>
              <Text style={{ color: 'rgba(255,255,255,0.8)', fontSize: 16, marginTop: 8 }}>Sign in to start your deliveries</Text>
            </Animated.View>
          </LinearGradient>

          {/* Form */}
          <Animated.View
            style={{
              opacity: formOpacity,
              transform: [{ translateY: formSlide }],
              flex: 1,
              paddingHorizontal: 28,
              paddingTop: 32,
            }}
          >
            <Input
              label="Phone Number"
              placeholder="+1 (555) 000-0000"
              leftIcon="call-outline"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
            />
            <Input
              label="Password"
              placeholder="Enter your password"
              leftIcon="lock-closed-outline"
              rightIcon={showPassword ? 'eye-off-outline' : 'eye-outline'}
              onRightIconPress={() => setShowPassword(!showPassword)}
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
            />

            <Pressable style={{ alignSelf: 'flex-end', marginBottom: 24, marginTop: -8 }}>
              <Text style={{ color: theme.primary, fontSize: 14, fontWeight: '600' }}>Forgot Password?</Text>
            </Pressable>

            <Button title="Sign In" onPress={handleLogin} loading={isLoading} icon="log-in-outline" />

            <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 28 }}>
              <View style={{ flex: 1, height: 1, backgroundColor: theme.border }} />
              <Text style={{ color: theme.textTertiary, fontSize: 13, marginHorizontal: 16 }}>or</Text>
              <View style={{ flex: 1, height: 1, backgroundColor: theme.border }} />
            </View>

            <Button title="Create New Account" onPress={() => router.push('/(auth)/signup')} variant="outline" icon="person-add-outline" />
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}