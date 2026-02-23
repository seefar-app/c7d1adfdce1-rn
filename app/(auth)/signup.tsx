import React, { useState, useRef, useEffect } from 'react';
import { View, Text, Pressable, KeyboardAvoidingView, Platform, ScrollView, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

export default function SignupScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }).start();
  }, []);

  const handleSignup = async () => {
    setLoading(true);
    await new Promise((res) => setTimeout(res, 1500));
    setLoading(false);
    router.push('/(auth)/verify-otp');
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled" bounces={false}>
          <LinearGradient
            colors={['#d97706', '#f59e0b']}
            style={{ paddingTop: insets.top + 20, paddingBottom: 40, paddingHorizontal: 28 }}
          >
            <Pressable onPress={() => router.back()} style={{ marginBottom: 24 }}>
              <View style={{ width: 42, height: 42, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' }}>
                <Ionicons name="arrow-back" size={22} color="#fff" />
              </View>
            </Pressable>
            <Text style={{ color: '#ffffff', fontSize: 32, fontWeight: '800' }}>Join{'\n'}HaulPro</Text>
            <Text style={{ color: 'rgba(255,255,255,0.8)', fontSize: 16, marginTop: 8 }}>Create your driver account</Text>
          </LinearGradient>

          <Animated.View style={{ opacity: fadeAnim, flex: 1, paddingHorizontal: 28, paddingTop: 32 }}>
            <Input label="Full Name" placeholder="Marcus Johnson" leftIcon="person-outline" value={name} onChangeText={setName} />
            <Input label="Phone Number" placeholder="+1 (555) 000-0000" leftIcon="call-outline" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
            <Input label="Email" placeholder="driver@email.com" leftIcon="mail-outline" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
            <Input label="Password" placeholder="Min. 8 characters" leftIcon="lock-closed-outline" value={password} onChangeText={setPassword} secureTextEntry />

            <View style={{ marginTop: 8 }}>
              <Button title="Create Account" onPress={handleSignup} loading={loading} icon="checkmark-circle-outline" />
            </View>

            <Pressable onPress={() => router.back()} style={{ alignItems: 'center', marginTop: 20, paddingBottom: 20 }}>
              <Text style={{ color: theme.textSecondary, fontSize: 14 }}>
                Already have an account? <Text style={{ color: theme.primary, fontWeight: '700' }}>Sign In</Text>
              </Text>
            </Pressable>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}