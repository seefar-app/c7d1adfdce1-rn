import React, { useState, useRef, useEffect } from 'react';
import { View, Text, Pressable, Animated, Dimensions, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { useLocation } from '@/hooks/useLocation';
import { useStore } from '@/store/useStore';
import { useAuthStore } from '@/store/useAuthStore';
import { StatusIndicator } from '@/components/ui/StatusIndicator';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Order } from '@/types';

const { width } = Dimensions.get('window');

export default function MapScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const theme = useTheme();
  const { location, loading: locationLoading } = useLocation();
  const { orders, activeOrders, isOnline, setOnline } = useStore();
  const { driver } = useAuthStore();
  const [selectedMarkerOrder, setSelectedMarkerOrder] = useState<Order | null>(null);

  const cardSlide = useRef(new Animated.Value(200)).current;
  const cardOpacity = useRef(new Animated.Value(0)).current;

  const pendingOrders = orders.filter((o) => o.status === 'pending_assignment');
  const allVisibleOrders = [...pendingOrders, ...activeOrders];

  useEffect(() => {
    if (selectedMarkerOrder) {
      Animated.parallel([
        Animated.spring(cardSlide, { toValue: 0, friction: 8, useNativeDriver: true }),
        Animated.timing(cardOpacity, { toValue: 1, duration: 300, useNativeDriver: true }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(cardSlide, { toValue: 200, duration: 250, useNativeDriver: true }),
        Animated.timing(cardOpacity, { toValue: 0, duration: 250, useNativeDriver: true }),
      ]).start();
    }
  }, [selectedMarkerOrder]);

  const defaultRegion = {
    latitude: location?.latitude || 29.7604,
    longitude: location?.longitude || -95.3698,
    latitudeDelta: 0.15,
    longitudeDelta: 0.15,
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      {/* Map */}
      <MapView
        style={{ flex: 1 }}
        provider={Platform.OS === 'android' ? PROVIDER_GOOGLE : undefined}
        initialRegion={defaultRegion}
        showsUserLocation
        showsMyLocationButton={false}
        onPress={() => setSelectedMarkerOrder(null)}
      >
        {allVisibleOrders.map((order) => (
          <React.Fragment key={order.id}>
            <Marker
              coordinate={{ latitude: order.pickupLat, longitude: order.pickupLng }}
              title={`Pickup: ${order.materialType}`}
              description={order.pickupAddress}
              onPress={() => setSelectedMarkerOrder(order)}
              pinColor="#16a34a"
            />
            <Marker
              coordinate={{ latitude: order.destLat, longitude: order.destLng }}
              title={`Delivery: ${order.materialType}`}
              description={order.destinationAddress}
              onPress={() => setSelectedMarkerOrder(order)}
              pinColor="#dc2626"
            />
          </React.Fragment>
        ))}
      </MapView>

      {/* Top Overlay */}
      <View style={{ position: 'absolute', top: insets.top + 10, left: 20, right: 20, zIndex: 10 }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          {/* Online Toggle */}
          <Pressable
            onPress={() => setOnline(!isOnline)}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 8,
              backgroundColor: isOnline ? 'rgba(22,163,74,0.95)' : 'rgba(120,113,108,0.95)',
              paddingHorizontal: 16,
              paddingVertical: 10,
              borderRadius: 30,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.15,
              shadowRadius: 8,
              elevation: 5,
            }}
          >
            <StatusIndicator isActive={isOnline} size={8} />
            <Text style={{ color: '#fff', fontWeight: '700', fontSize: 14 }}>
              {isOnline ? 'Online' : 'Offline'}
            </Text>
          </Pressable>

          {/* Stats Bubble */}
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 10,
              backgroundColor: 'rgba(255,255,255,0.95)',
              paddingHorizontal: 16,
              paddingVertical: 10,
              borderRadius: 30,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 8,
              elevation: 5,
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <Ionicons name="flash" size={16} color={theme.primary} />
              <Text style={{ color: theme.text, fontWeight: '700', fontSize: 13 }}>{pendingOrders.length} New</Text>
            </View>
            <View style={{ width: 1, height: 16, backgroundColor: theme.border }} />
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <Ionicons name="cube" size={16} color={theme.info} />
              <Text style={{ color: theme.text, fontWeight: '700', fontSize: 13 }}>{activeOrders.length} Active</Text>
            </View>
          </View>
        </View>
      </View>

      {/* My Location Button */}
      <Pressable
        style={{
          position: 'absolute',
          bottom: selectedMarkerOrder ? 240 : 30,
          right: 20,
          width: 48,
          height: 48,
          borderRadius: 24,
          backgroundColor: theme.surface,
          alignItems: 'center',
          justifyContent: 'center',
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.15,
          shadowRadius: 8,
          elevation: 5,
        }}
      >
        <Ionicons name="locate" size={22} color={theme.primary} />
      </Pressable>

      {/* Order Preview Card */}
      {selectedMarkerOrder && (
        <Animated.View
          style={{
            position: 'absolute',
            bottom: 20,
            left: 16,
            right: 16,
            opacity: cardOpacity,
            transform: [{ translateY: cardSlide }],
          }}
        >
          <Card elevated onPress={() => router.push(`/order/${selectedMarkerOrder.id}`)}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
              <View style={{ flex: 1 }}>
                <Text style={{ color: theme.text, fontSize: 17, fontWeight: '700' }}>{selectedMarkerOrder.materialType}</Text>
                <Text style={{ color: theme.textSecondary, fontSize: 13, marginTop: 2 }}>
                  {selectedMarkerOrder.orderNumber} · {selectedMarkerOrder.weight} tons
                </Text>
              </View>
              <Badge status={selectedMarkerOrder.status} />
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTopWidth: 1, borderTopColor: theme.borderLight }}>
              <View style={{ flexDirection: 'row', gap: 12 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                  <Ionicons name="navigate-outline" size={14} color={theme.textTertiary} />
                  <Text style={{ color: theme.textSecondary, fontSize: 13 }}>{selectedMarkerOrder.estimatedDistance} mi</Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                  <Ionicons name="time-outline" size={14} color={theme.textTertiary} />
                  <Text style={{ color: theme.textSecondary, fontSize: 13 }}>
                    {Math.floor(selectedMarkerOrder.estimatedDuration / 60)}h {selectedMarkerOrder.estimatedDuration % 60}m
                  </Text>
                </View>
              </View>
              <Text style={{ color: theme.primary, fontSize: 22, fontWeight: '800' }}>
                ${selectedMarkerOrder.estimatedEarnings.toFixed(0)}
              </Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 12, gap: 6 }}>
              <Text style={{ color: theme.primary, fontWeight: '700', fontSize: 14 }}>View Details</Text>
              <Ionicons name="arrow-forward" size={16} color={theme.primary} />
            </View>
          </Card>
        </Animated.View>
      )}
    </View>
  );
}