import React, { useRef, useEffect } from 'react';
import { View, Text, ScrollView, Pressable, Animated } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { format } from 'date-fns';

export default function HistoryScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const theme = useTheme();
  const { completedOrders } = useStore();

  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }).start();
  }, []);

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
          flexDirection: 'row',
          alignItems: 'center',
          gap: 16,
        }}
      >
        <Pressable
          onPress={() => router.back()}
          style={{
            width: 42,
            height: 42,
            borderRadius: 14,
            backgroundColor: theme.background,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Ionicons name="arrow-back" size={22} color={theme.text} />
        </Pressable>
        <Text style={{ color: theme.text, fontSize: 22, fontWeight: '800', flex: 1 }}>Delivery History</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
        <Animated.View style={{ opacity: fadeAnim }}>
          {completedOrders.length === 0 ? (
            <View style={{ alignItems: 'center', paddingTop: 80 }}>
              <View style={{ width: 80, height: 80, borderRadius: 40, backgroundColor: theme.warningLight, alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
                <Ionicons name="time-outline" size={36} color={theme.primary} />
              </View>
              <Text style={{ color: theme.text, fontSize: 20, fontWeight: '700', marginBottom: 8 }}>No History Yet</Text>
              <Text style={{ color: theme.textSecondary, fontSize: 15, textAlign: 'center' }}>
                Completed deliveries will appear here.
              </Text>
            </View>
          ) : (
            completedOrders.map((order, index) => (
              <Card
                key={order.id}
                onPress={() => router.push(`/order/${order.id}`)}
                style={{ marginBottom: 14 }}
              >
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                  <View style={{ flex: 1 }}>
                    <Text style={{ color: theme.text, fontSize: 16, fontWeight: '700' }}>{order.materialType}</Text>
                    <Text style={{ color: theme.textSecondary, fontSize: 13, marginTop: 2 }}>
                      {order.orderNumber} · {order.weight} tons
                    </Text>
                  </View>
                  <Badge status="completed" />
                </View>

                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                  <Avatar source={order.customerAvatar} name={order.customerName} size={34} />
                  <Text style={{ color: theme.textSecondary, fontSize: 13 }}>{order.customerName}</Text>
                </View>

                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTopWidth: 1, borderTopColor: theme.borderLight }}>
                  <View style={{ flexDirection: 'row', gap: 12 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                      <Ionicons name="navigate-outline" size={14} color={theme.textTertiary} />
                      <Text style={{ color: theme.textSecondary, fontSize: 12 }}>{order.estimatedDistance} mi</Text>
                    </View>
                    {order.completedAt && (
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                        <Ionicons name="calendar-outline" size={14} color={theme.textTertiary} />
                        <Text style={{ color: theme.textSecondary, fontSize: 12 }}>
                          {format(new Date(order.completedAt), 'MMM d, yyyy')}
                        </Text>
                      </View>
                    )}
                  </View>
                  <Text style={{ color: theme.success, fontSize: 17, fontWeight: '800' }}>+${order.estimatedEarnings.toFixed(0)}</Text>
                </View>
              </Card>
            ))
          )}
        </Animated.View>
      </ScrollView>
    </View>
  );
}