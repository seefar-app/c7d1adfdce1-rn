import React, { useRef, useEffect, useState } from 'react';
import { View, Text, ScrollView, Pressable, Animated, Linking, Alert, Dimensions, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Avatar } from '@/components/ui/Avatar';
import { OrderStatus } from '@/types';

const { width } = Dimensions.get('window');

const statusFlow: { status: OrderStatus; label: string; icon: string }[] = [
  { status: 'accepted', label: 'Accepted', icon: 'checkmark-circle' },
  { status: 'en_route_to_pickup', label: 'En Route to Pickup', icon: 'navigate' },
  { status: 'at_pickup', label: 'At Pickup Location', icon: 'location' },
  { status: 'pickup_confirmed', label: 'Pickup Confirmed', icon: 'camera' },
  { status: 'in_transit', label: 'In Transit', icon: 'truck' },
  { status: 'at_destination', label: 'At Destination', icon: 'flag' },
  { status: 'completed', label: 'Delivered', icon: 'checkmark-done-circle' },
];

export default function OrderDetailScreen() {
  const { id } = useLocalSearchParams();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const theme = useTheme();
  const { orders, acceptOrder, updateOrderStatus } = useStore();
  const [loading, setLoading] = useState(false);

  const order = orders.find((o) => o.id === id);

  const contentFade = useRef(new Animated.Value(0)).current;
  const slideUp = useRef(new Animated.Value(40)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(contentFade, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.timing(slideUp, { toValue: 0, duration: 500, useNativeDriver: true }),
    ]).start();
  }, []);

  if (!order) {
    return (
      <View style={{ flex: 1, backgroundColor: theme.background, alignItems: 'center', justifyContent: 'center' }}>
        <Ionicons name="alert-circle-outline" size={48} color={theme.textTertiary} />
        <Text style={{ color: theme.text, fontSize: 18, fontWeight: '600', marginTop: 12 }}>Order not found</Text>
        <Pressable onPress={() => router.back()} style={{ marginTop: 20 }}>
          <Text style={{ color: theme.primary, fontWeight: '700' }}>Go Back</Text>
        </Pressable>
      </View>
    );
  }

  const getNextAction = (): { label: string; nextStatus: OrderStatus; icon: string } | null => {
    switch (order.status) {
      case 'pending_assignment':
        return { label: 'Accept Order', nextStatus: 'accepted', icon: 'checkmark-circle' };
      case 'accepted':
        return { label: 'Start Navigation', nextStatus: 'en_route_to_pickup', icon: 'navigate' };
      case 'en_route_to_pickup':
        return { label: 'Arrived at Pickup', nextStatus: 'at_pickup', icon: 'location' };
      case 'at_pickup':
        return { label: 'Take Pickup Photo', nextStatus: 'pickup_confirmed', icon: 'camera' };
      case 'pickup_confirmed':
        return { label: 'Start Delivery', nextStatus: 'in_transit', icon: 'truck' };
      case 'in_transit':
        return { label: 'Arrived at Destination', nextStatus: 'at_destination', icon: 'flag' };
      case 'at_destination':
        return { label: 'Confirm Delivery', nextStatus: 'delivery_confirmed', icon: 'camera' };
      case 'delivery_confirmed':
        return { label: 'Complete Order', nextStatus: 'completed', icon: 'checkmark-done-circle' };
      default:
        return null;
    }
  };

  const handleAction = async () => {
    const action = getNextAction();
    if (!action) return;

    setLoading(true);

    if (action.nextStatus === 'pickup_confirmed' || action.nextStatus === 'delivery_confirmed') {
      setLoading(false);
      router.push(`/delivery/${order.id}/proof`);
      return;
    }

    await new Promise((res) => setTimeout(res, 800));

    if (order.status === 'pending_assignment') {
      acceptOrder(order.id);
    } else {
      updateOrderStatus(order.id, action.nextStatus);
    }

    setLoading(false);
  };

  const handleCall = () => {
    Linking.openURL(`tel:${order.customerPhone}`);
  };

  const handleMessage = () => {
    Alert.alert('Quick Messages', 'Select a message to send', [
      { text: "I'm on my way", onPress: () => Alert.alert('Sent!', 'Message sent to customer.') },
      { text: 'Running 10 min late', onPress: () => Alert.alert('Sent!', 'Message sent to customer.') },
      { text: "I've arrived", onPress: () => Alert.alert('Sent!', 'Message sent to customer.') },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const currentStepIndex = statusFlow.findIndex((s) => s.status === order.status);
  const nextAction = getNextAction();

  const mapRegion = {
    latitude: (order.pickupLat + order.destLat) / 2,
    longitude: (order.pickupLng + order.destLng) / 2,
    latitudeDelta: Math.abs(order.pickupLat - order.destLat) * 1.5 + 0.05,
    longitudeDelta: Math.abs(order.pickupLng - order.destLng) * 1.5 + 0.05,
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      {/* Map Header */}
      <View style={{ height: 260, position: 'relative' }}>
        <MapView
          style={{ flex: 1 }}
          provider={Platform.OS === 'android' ? PROVIDER_GOOGLE : undefined}
          region={mapRegion}
          scrollEnabled={false}
          zoomEnabled={false}
        >
          <Marker
            coordinate={{ latitude: order.pickupLat, longitude: order.pickupLng }}
            title="Pickup"
            pinColor="#16a34a"
          />
          <Marker
            coordinate={{ latitude: order.destLat, longitude: order.destLng }}
            title="Delivery"
            pinColor="#dc2626"
          />
        </MapView>

        {/* Gradient overlay */}
        <LinearGradient
          colors={['rgba(0,0,0,0.4)', 'transparent', 'rgba(0,0,0,0.2)']}
          locations={[0, 0.5, 1]}
          style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
        />

        {/* Back Button */}
        <Pressable
          onPress={() => router.back()}
          style={{
            position: 'absolute',
            top: insets.top + 8,
            left: 16,
            width: 44,
            height: 44,
            borderRadius: 14,
            backgroundColor: 'rgba(0,0,0,0.4)',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </Pressable>

        {/* Order Number Badge */}
        <View
          style={{
            position: 'absolute',
            top: insets.top + 8,
            right: 16,
            backgroundColor: 'rgba(0,0,0,0.4)',
            paddingHorizontal: 14,
            paddingVertical: 8,
            borderRadius: 20,
          }}
        >
          <Text style={{ color: '#fff', fontWeight: '700', fontSize: 13 }}>{order.orderNumber}</Text>
        </View>
      </View>

      {/* Content */}
      <ScrollView
        style={{ flex: 1, marginTop: -20 }}
        contentContainerStyle={{ paddingBottom: nextAction ? 100 : 40 }}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          style={{
            opacity: contentFade,
            transform: [{ translateY: slideUp }],
            backgroundColor: theme.background,
            borderTopLeftRadius: 24,
            borderTopRightRadius: 24,
            paddingHorizontal: 20,
            paddingTop: 24,
          }}
        >
          {/* Order Info */}
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
            <View style={{ flex: 1 }}>
              <Text style={{ color: theme.text, fontSize: 24, fontWeight: '800' }}>{order.materialType}</Text>
              <Text style={{ color: theme.textSecondary, fontSize: 14, marginTop: 4 }}>
                {order.weight} tons · {order.estimatedDistance} miles
              </Text>
            </View>
            <View style={{ alignItems: 'flex-end', gap: 6 }}>
              <Text style={{ color: theme.primary, fontSize: 28, fontWeight: '800' }}>${order.estimatedEarnings}</Text>
              <Badge status={order.status} />
            </View>
          </View>

          {/* Route Card */}
          <Card style={{ marginBottom: 16 }}>
            <View style={{ gap: 14 }}>
              <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12 }}>
                <View style={{ alignItems: 'center', paddingTop: 2 }}>
                  <View style={{ width: 14, height: 14, borderRadius: 7, backgroundColor: theme.success, borderWidth: 3, borderColor: theme.successLight }} />
                  <View style={{ width: 2, height: 32, backgroundColor: theme.border, marginVertical: 4 }} />
                  <View style={{ width: 14, height: 14, borderRadius: 3, backgroundColor: theme.error, borderWidth: 3, borderColor: theme.errorLight }} />
                </View>
                <View style={{ flex: 1, gap: 14 }}>
                  <View>
                    <Text style={{ color: theme.textTertiary, fontSize: 11, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5 }}>Pickup Location</Text>
                    <Text style={{ color: theme.text, fontSize: 14, fontWeight: '600', marginTop: 3 }}>{order.pickupAddress}</Text>
                  </View>
                  <View>
                    <Text style={{ color: theme.textTertiary, fontSize: 11, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5 }}>Delivery Location</Text>
                    <Text style={{ color: theme.text, fontSize: 14, fontWeight: '600', marginTop: 3 }}>{order.destinationAddress}</Text>
                  </View>
                </View>
              </View>
            </View>
          </Card>

          {/* Estimated Time & Distance */}
          <View style={{ flexDirection: 'row', gap: 12, marginBottom: 16 }}>
            <Card style={{ flex: 1 }}>
              <View style={{ alignItems: 'center' }}>
                <Ionicons name="time-outline" size={22} color={theme.primary} />
                <Text style={{ color: theme.text, fontSize: 18, fontWeight: '800', marginTop: 6 }}>
                  {Math.floor(order.estimatedDuration / 60)}h {order.estimatedDuration % 60}m
                </Text>
                <Text style={{ color: theme.textTertiary, fontSize: 11, marginTop: 2 }}>Est. Duration</Text>
              </View>
            </Card>
            <Card style={{ flex: 1 }}>
              <View style={{ alignItems: 'center' }}>
                <MaterialCommunityIcons name="weight" size={22} color={theme.primary} />
                <Text style={{ color: theme.text, fontSize: 18, fontWeight: '800', marginTop: 6 }}>{order.weight} tons</Text>
                <Text style={{ color: theme.textTertiary, fontSize: 11, marginTop: 2 }}>Total Weight</Text>
              </View>
            </Card>
          </View>

          {/* Special Instructions */}
          {order.specialInstructions && (
            <Card style={{ marginBottom: 16, backgroundColor: theme.warningLight }}>
              <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 10 }}>
                <Ionicons name="alert-circle" size={22} color={theme.primary} />
                <View style={{ flex: 1 }}>
                  <Text style={{ color: theme.text, fontSize: 14, fontWeight: '700', marginBottom: 4 }}>Special Instructions</Text>
                  <Text style={{ color: theme.textSecondary, fontSize: 14, lineHeight: 20 }}>{order.specialInstructions}</Text>
                </View>
              </View>
            </Card>
          )}

          {/* Customer Contact */}
          <Card style={{ marginBottom: 16 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <Avatar source={order.customerAvatar} name={order.customerName} size={48} />
                <View>
                  <Text style={{ color: theme.text, fontSize: 15, fontWeight: '700' }}>{order.customerName}</Text>
                  <Text style={{ color: theme.textSecondary, fontSize: 13 }}>Customer</Text>
                </View>
              </View>
              <View style={{ flexDirection: 'row', gap: 10 }}>
                <Pressable
                  onPress={handleMessage}
                  style={{ width: 44, height: 44, borderRadius: 14, backgroundColor: theme.infoLight, alignItems: 'center', justifyContent: 'center' }}
                >
                  <Ionicons name="chatbubble-outline" size={20} color={theme.info} />
                </Pressable>
                <Pressable
                  onPress={handleCall}
                  style={{ width: 44, height: 44, borderRadius: 14, backgroundColor: theme.successLight, alignItems: 'center', justifyContent: 'center' }}
                >
                  <Ionicons name="call-outline" size={20} color={theme.success} />
                </Pressable>
              </View>
            </View>
          </Card>

          {/* Status Timeline */}
          {order.status !== 'pending_assignment' && order.status !== 'completed' && (
            <Card style={{ marginBottom: 16 }}>
              <Text style={{ color: theme.text, fontSize: 16, fontWeight: '700', marginBottom: 16 }}>Delivery Progress</Text>
              {statusFlow.map((step, index) => {
                const isCompleted = index <= currentStepIndex;
                const isCurrent = index === currentStepIndex;
                return (
                  <View key={step.status} style={{ flexDirection: 'row', gap: 12, marginBottom: index < statusFlow.length - 1 ? 0 : 0 }}>
                    <View style={{ alignItems: 'center' }}>
                      <View
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: 14,
                          backgroundColor: isCompleted ? theme.primary : theme.borderLight,
                          alignItems: 'center',
                          justifyContent: 'center',
                          borderWidth: isCurrent ? 3 : 0,
                          borderColor: isCurrent ? theme.warningLight : 'transparent',
                        }}
                      >
                        <Ionicons
                          name={isCompleted ? 'checkmark' : (step.icon as any)}
                          size={14}
                          color={isCompleted ? '#fff' : theme.textTertiary}
                        />
                      </View>
                      {index < statusFlow.length - 1 && (
                        <View
                          style={{
                            width: 2,
                            height: 24,
                            backgroundColor: isCompleted ? theme.primary : theme.border,
                            marginVertical: 2,
                          }}
                        />
                      )}
                    </View>
                    <View style={{ flex: 1, paddingBottom: 16 }}>
                      <Text
                        style={{
                          color: isCurrent ? theme.primary : isCompleted ? theme.text : theme.textTertiary,
                          fontSize: 14,
                          fontWeight: isCurrent ? '700' : '500',
                        }}
                      >
                        {step.label}
                      </Text>
                    </View>
                  </View>
                );
              })}
            </Card>
          )}
        </Animated.View>
      </ScrollView>

      {/* Action Button */}
      {nextAction && order.status !== 'completed' && (
        <View
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            padding: 20,
            paddingBottom: insets.bottom + 12,
            backgroundColor: theme.surface,
            borderTopWidth: 1,
            borderTopColor: theme.borderLight,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: -4 },
            shadowOpacity: 0.08,
            shadowRadius: 12,
            elevation: 10,
          }}
        >
          <Button
            title={nextAction.label}
            onPress={handleAction}
            loading={loading}
            icon={nextAction.icon as any}
            size="lg"
          />
        </View>
      )}

      {/* Completed State */}
      {order.status === 'completed' && (
        <View
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            padding: 20,
            paddingBottom: insets.bottom + 12,
            backgroundColor: theme.successLight,
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
            <Ionicons name="checkmark-done-circle" size={24} color={theme.success} />
            <Text style={{ color: theme.success, fontSize: 17, fontWeight: '700' }}>Delivery Completed</Text>
          </View>
        </View>
      )}
    </View>
  );
}