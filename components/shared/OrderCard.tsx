import React, { useRef, useEffect } from 'react';
import { View, Text, Pressable, Animated } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { Order } from '@/types';

interface OrderCardProps {
  order: Order;
  onPress: () => void;
  index?: number;
}

const materialIcons: Record<string, string> = {
  cement: 'sack',
  aggregate: 'grain',
  steel: 'pipe',
  wood: 'tree',
  plumbing: 'pipe-wrench',
  masonry: 'wall',
};

export function OrderCard({ order, onPress, index = 0 }: OrderCardProps) {
  const theme = useTheme();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 400, delay: index * 80, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 400, delay: index * 80, useNativeDriver: true }),
    ]).start();
  }, []);

  const iconName = materialIcons[order.materialCategory] || 'package-variant';

  return (
    <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }], marginBottom: 14 }}>
      <Card onPress={onPress} elevated>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1, gap: 12 }}>
            <View
              style={{
                width: 48,
                height: 48,
                borderRadius: 14,
                backgroundColor: theme.warningLight,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <MaterialCommunityIcons name={iconName as any} size={24} color={theme.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ color: theme.text, fontSize: 16, fontWeight: '700' }}>{order.materialType}</Text>
              <Text style={{ color: theme.textSecondary, fontSize: 13, marginTop: 2 }}>{order.orderNumber} · {order.weight} tons</Text>
            </View>
          </View>
          <Badge status={order.status} />
        </View>

        <View style={{ gap: 10, marginBottom: 14 }}>
          <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 10 }}>
            <View style={{ alignItems: 'center', paddingTop: 2 }}>
              <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: theme.success, borderWidth: 2, borderColor: theme.successLight }} />
              <View style={{ width: 1.5, height: 24, backgroundColor: theme.border, marginVertical: 2 }} />
              <View style={{ width: 10, height: 10, borderRadius: 2, backgroundColor: theme.error, borderWidth: 2, borderColor: theme.errorLight }} />
            </View>
            <View style={{ flex: 1, gap: 10 }}>
              <View>
                <Text style={{ color: theme.textTertiary, fontSize: 11, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5 }}>Pickup</Text>
                <Text style={{ color: theme.text, fontSize: 13, marginTop: 1 }} numberOfLines={1}>{order.pickupAddress}</Text>
              </View>
              <View>
                <Text style={{ color: theme.textTertiary, fontSize: 11, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5 }}>Delivery</Text>
                <Text style={{ color: theme.text, fontSize: 13, marginTop: 1 }} numberOfLines={1}>{order.destinationAddress}</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 14, borderTopWidth: 1, borderTopColor: theme.borderLight }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <Ionicons name="navigate-outline" size={14} color={theme.textTertiary} />
            <Text style={{ color: theme.textSecondary, fontSize: 13 }}>{order.estimatedDistance} mi</Text>
            <Text style={{ color: theme.border, marginHorizontal: 4 }}>·</Text>
            <Ionicons name="time-outline" size={14} color={theme.textTertiary} />
            <Text style={{ color: theme.textSecondary, fontSize: 13 }}>{Math.round(order.estimatedDuration / 60)}h {order.estimatedDuration % 60}m</Text>
          </View>
          <Text style={{ color: theme.primary, fontSize: 20, fontWeight: '800' }}>${order.estimatedEarnings.toFixed(0)}</Text>
        </View>
      </Card>
    </Animated.View>
  );
}