import React, { useState, useRef, useEffect } from 'react';
import { View, Text, Pressable, TextInput, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Button } from '@/components/ui/Button';
import { useAuthStore } from '@/store/useAuthStore';
import * as Haptics from 'expo-haptics';

export default function VerifyOtpScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const { verifyOtp, isLoading } = useAuthStore();
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef<(TextInput | null)[]>([]);

  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }).start();
    setTimeout(() => inputRefs.current[0]?.focus(), 500);
  }, []);

  const handleCodeChange = (text: string, index: number) => {
    const newCode = [...code];
    newCode[index] = text;
    setCode(newCode);

    if (text && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    if (newCode.every((c) => c !== '')) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async () => {
    const fullCode = code.join('');
    await verifyOtp(fullCode);
    router.replace('/(tabs)');
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <LinearGradient
        colors={['#d97706', '#f59e0b']}
        style={{ paddingTop: insets.top + 20, paddingBottom: 40, paddingHorizontal: 28 }}
      >
        <Pressable onPress={() => router.back()} style={{ marginBottom: 24 }}>
          <View style={{ width: 42, height: 42, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' }}>
            <Ionicons name="arrow-back" size={22} color="#fff" />
          </View>
        </Pressable>
        <Text style={{ color: '#ffffff', fontSize: 32, fontWeight: '800' }}>Verify{'\n'}Phone</Text>
        <Text style={{ color: 'rgba(255,255,255,0.8)', fontSize: 16, marginTop: 8 }}>Enter the 6-digit code sent to your phone</Text>
      </LinearGradient>

      <Animated.View style={{ opacity: fadeAnim, flex: 1, paddingHorizontal: 28, paddingTop: 40 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 40 }}>
          {code.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => (inputRefs.current[index] = ref)}
              value={digit}
              onChangeText={(text) => handleCodeChange(text.replace(/[^0-9]/g, ''), index)}
              onKeyPress={(e) => handleKeyPress(e, index)}
              maxLength={1}
              keyboardType="number-pad"
              style={{
                width: 50,
                height: 60,
                borderRadius: 16,
                borderWidth: 2,
                borderColor: digit ? theme.primary : theme.border,
                backgroundColor: digit ? theme.warningLight : theme.surface,
                textAlign: 'center',
                fontSize: 24,
                fontWeight: '700',
                color: theme.text,
              }}
            />
          ))}
        </View>

        <Button title="Verify & Continue" onPress={handleVerify} loading={isLoading} icon="checkmark-done" />

        <Pressable style={{ alignItems: 'center', marginTop: 28 }}>
          <Text style={{ color: theme.textSecondary, fontSize: 14 }}>
            Didn't receive a code? <Text style={{ color: theme.primary, fontWeight: '700' }}>Resend</Text>
          </Text>
        </Pressable>
      </Animated.View>
    </View>
  );
}