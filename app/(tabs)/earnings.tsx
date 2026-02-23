import React, { useRef, useEffect } from 'react';
import { View, Text, ScrollView, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { EarningsChart } from '@/components/shared/EarningsChart';

export default function EarningsScreen() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const { weeklyStats, earnings } = useStore();

  const headerFade = useRef(new Animated.Value(0)).current;
  const amountScale = useRef(new Animated.Value(0.5)).current;
  const contentFade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.stagger(200, [
      Animated.timing(headerFade, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.spring(amountScale, { toValue: 1, friction: 4, useNativeDriver: true }),
      Animated.timing(contentFade, { toValue: 1, duration: 500, useNativeDriver: true }),
    ]).start();
  }, []);

  const stats = [
    { icon: 'cube', label: 'Deliveries', value: weeklyStats.totalDeliveries.toString(), color: theme.info },
    { icon: 'navigate', label: 'Distance', value: `${weeklyStats.totalDistance} mi`, color: theme.success },
    { icon: 'time', label: 'Hours', value: `${weeklyStats.totalHours}h`, color: theme.accent },
    { icon: 'star', label: 'Rating', value: weeklyStats.averageRating.toFixed(1), color: theme.warning },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <ScrollView showsVerticalScrollIndicator={false} bounces={true}>
        {/* Header with Earnings */}
        <LinearGradient
          colors={['#92400e', '#b45309', '#d97706']}
          style={{ paddingTop: insets.top + 12, paddingBottom: 40, paddingHorizontal: 24 }}
        >
          <Animated.View style={{ opacity: headerFade }}>
            <Text style={{ color: 'rgba(255,255,255,0.7)', fontSize: 16, fontWeight: '600' }}>This Week's Earnings</Text>
          </Animated.View>
          <Animated.View style={{ transform: [{ scale: amountScale }], marginTop: 8 }}>
            <Text style={{ color: '#ffffff', fontSize: 48, fontWeight: '800' }}>
              ${weeklyStats.totalEarnings.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </Text>
          </Animated.View>

          {/* Quick Stats */}
          <Animated.View
            style={{
              opacity: headerFade,
              flexDirection: 'row',
              marginTop: 24,
              gap: 12,
            }}
          >
            {stats.map((stat) => (
              <View
                key={stat.label}
                style={{
                  flex: 1,
                  backgroundColor: 'rgba(255,255,255,0.12)',
                  borderRadius: 14,
                  padding: 12,
                  alignItems: 'center',
                }}
              >
                <Ionicons name={stat.icon as any} size={18} color="#fbbf24" />
                <Text style={{ color: '#ffffff', fontSize: 16, fontWeight: '800', marginTop: 4 }}>{stat.value}</Text>
                <Text style={{ color: 'rgba(255,255,255,0.6)', fontSize: 10, fontWeight: '600', marginTop: 2 }}>{stat.label}</Text>
              </View>
            ))}
          </Animated.View>
        </LinearGradient>

        <Animated.View style={{ opacity: contentFade, padding: 20 }}>
          {/* Chart */}
          <Card style={{ marginBottom: 20 }}>
            <Text style={{ color: theme.text, fontSize: 18, fontWeight: '700', marginBottom: 4 }}>Weekly Overview</Text>
            <Text style={{ color: theme.textSecondary, fontSize: 13, marginBottom: 8 }}>Jan 9 – Jan 15, 2024</Text>
            <EarningsChart data={weeklyStats.dailyEarnings} />
          </Card>

          {/* Recent Earnings */}
          <Text style={{ color: theme.text, fontSize: 20, fontWeight: '700', marginBottom: 14 }}>Recent Earnings</Text>
          {earnings.map((earning, index) => (
            <Animated.View key={earning.id}>
              <Card style={{ marginBottom: 12 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, flex: 1 }}>
                    <View
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: 14,
                        backgroundColor: theme.warningLight,
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Ionicons name="cube" size={22} color={theme.primary} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={{ color: theme.text, fontSize: 15, fontWeight: '600' }}>{earning.materialType}</Text>
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 3 }}>
                        <Text style={{ color: theme.textTertiary, fontSize: 12 }}>{earning.orderNumber}</Text>
                        <Text style={{ color: theme.border }}>·</Text>
                        <Text style={{ color: theme.textTertiary, fontSize: 12 }}>{earning.distance} mi</Text>
                      </View>
                    </View>
                  </View>
                  <View style={{ alignItems: 'flex-end', gap: 4 }}>
                    <Text style={{ color: theme.success, fontSize: 17, fontWeight: '800' }}>+${earning.amount.toFixed(2)}</Text>
                    <Badge status={earning.paymentStatus} size="sm" />
                  </View>
                </View>
              </Card>
            </Animated.View>
          ))}
          <View style={{ height: 40 }} />
        </Animated.View>
      </ScrollView>
    </View>
  );
}