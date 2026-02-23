import React, { useState, useRef, useEffect } from 'react';
import { View, Text, Pressable, Animated, Alert, TextInput } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { Image } from 'expo-image';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import * as Haptics from 'expo-haptics';

export default function DeliveryProofScreen() {
  const { id } = useLocalSearchParams();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const theme = useTheme();
  const { orders, updateOrderStatus } = useStore();
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  const order = orders.find((o) => o.id === id);
  const isPickup = order?.status === 'at_pickup';

  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }).start();
  }, []);

  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Needed', 'Camera access is required for proof photos.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      quality: 0.7,
      allowsEditing: false,
      aspect: [4, 3],
    });

    if (!result.canceled) {
      setPhotoUri(result.assets[0].uri);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  };

  const pickFromGallery = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      quality: 0.7,
      allowsEditing: false,
    });

    if (!result.canceled) {
      setPhotoUri(result.assets[0].uri);
    }
  };

  const handleSubmit = async () => {
    if (!photoUri) {
      Alert.alert('Photo Required', 'Please take a photo for proof of delivery.');
      return;
    }

    setLoading(true);
    await new Promise((res) => setTimeout(res, 1200));

    const nextStatus = isPickup ? 'pickup_confirmed' : 'delivery_confirmed';
    updateOrderStatus(order!.id, nextStatus);

    setLoading(false);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    router.back();
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      {/* Header */}
      <View
        style={{
          paddingTop: insets.top + 12,
          paddingBottom: 16,
          paddingHorizontal: 20,
          backgroundColor: theme.surface,
          borderBottomWidth: 1,
          borderBottomColor: theme.borderLight,
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Pressable onPress={() => router.back()}>
            <Ionicons name="close" size={28} color={theme.text} />
          </Pressable>
          <Text style={{ color: theme.text, fontSize: 18, fontWeight: '700' }}>
            {isPickup ? 'Pickup Proof' : 'Delivery Proof'}
          </Text>
          <View style={{ width: 28 }} />
        </View>
      </View>

      <Animated.View style={{ opacity: fadeAnim, flex: 1, padding: 20 }}>
        {/* Photo Section */}
        <Card style={{ marginBottom: 20 }}>
          <Text style={{ color: theme.text, fontSize: 16, fontWeight: '700', marginBottom: 12 }}>
            📸 {isPickup ? 'Photo at Pickup' : 'Photo at Delivery'}
          </Text>

          {photoUri ? (
            <View>
              <Image
                source={{ uri: photoUri }}
                style={{ width: '100%', height: 220, borderRadius: 16 }}
                contentFit="cover"
              />
              <Pressable
                onPress={() => setPhotoUri(null)}
                style={{
                  position: 'absolute',
                  top: 10,
                  right: 10,
                  width: 36,
                  height: 36,
                  borderRadius: 18,
                  backgroundColor: 'rgba(0,0,0,0.6)',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Ionicons name="close" size={20} color="#fff" />
              </Pressable>
            </View>
          ) : (
            <View style={{ gap: 12 }}>
              <Pressable
                onPress={takePhoto}
                style={{
                  height: 180,
                  borderRadius: 16,
                  borderWidth: 2,
                  borderColor: theme.primary,
                  borderStyle: 'dashed',
                  backgroundColor: theme.warningLight,
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                }}
              >
                <View style={{ width: 60, height: 60, borderRadius: 30, backgroundColor: theme.primary, alignItems: 'center', justifyContent: 'center' }}>
                  <Ionicons name="camera" size={30} color="#fff" />
                </View>
                <Text style={{ color: theme.primary, fontSize: 16, fontWeight: '700' }}>Take Photo</Text>
                <Text style={{ color: theme.textTertiary, fontSize: 13 }}>Capture proof of {isPickup ? 'pickup' : 'delivery'}</Text>
              </Pressable>
              <Pressable
                onPress={pickFromGallery}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                  paddingVertical: 12,
                }}
              >
                <Ionicons name="images-outline" size={18} color={theme.textSecondary} />
                <Text style={{ color: theme.textSecondary, fontSize: 14, fontWeight: '600' }}>Choose from Gallery</Text>
              </Pressable>
            </View>
          )}
        </Card>

        {/* Notes */}
        <Card style={{ marginBottom: 20 }}>
          <Text style={{ color: theme.text, fontSize: 16, fontWeight: '700', marginBottom: 10 }}>📝 Notes (optional)</Text>
          <TextInput
            value={notes}
            onChangeText={setNotes}
            placeholder="Add any notes about the delivery..."
            placeholderTextColor={theme.textTertiary}
            multiline
            numberOfLines={4}
            style={{
              color: theme.text,
              fontSize: 15,
              backgroundColor: theme.background,
              borderRadius: 12,
              padding: 14,
              minHeight: 100,
              textAlignVertical: 'top',
            }}
          />
        </Card>

        {/* Submit */}
        <Button
          title={isPickup ? 'Confirm Pickup' : 'Confirm Delivery'}
          onPress={handleSubmit}
          loading={loading}
          icon="checkmark-circle"
          size="lg"
          disabled={!photoUri}
        />
      </Animated.View>
    </View>
  );
}