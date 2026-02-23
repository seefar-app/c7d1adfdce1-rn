import React, { useState, useRef, useEffect } from 'react';
import { View, Text, ScrollView, Pressable, Animated, RefreshControl } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';
import { OrderCard } from '@/components/shared/OrderCard';
import { Skeleton } from '@/components/ui/Skeleton';

type Tab = 'available' | 'active' | 'completed';

export default function OrdersScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const theme = useTheme();
  const { orders, activeOrders, completedOrders, isLoading, refreshOrders } = useStore();
  const [activeTab, setActiveTab] = useState<Tab>('available');
  const [refreshing, setRefreshing] = useState(false);

  const indicatorAnim = useRef(new Animated.Value(0)).current;

  const tabs: { key: Tab; label: string; count: number }[] = [
    { key: 'available', label: 'Available', count: orders.filter((o) => o.status === 'pending_assignment').length },
    { key: 'active', label: 'Active', count: activeOrders.length },
    { key: 'completed', label: 'Done', count: completedOrders.length },
  ];

  useEffect(() => {
    const index = tabs.findIndex((t) => t.key === activeTab);
    Animated.spring(indicatorAnim, { toValue: index, friction: 8, useNativeDriver: true }).start();
  }, [activeTab]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await refreshOrders();
    setRefreshing(false);
  };

  const getFilteredOrders = () => {
    switch (activeTab) {
      case 'available':
        return orders.filter((o) => o.status === 'pending_assignment');
      case 'active':
        return activeOrders;
      case 'completed':
        return completedOrders;
    }
  };

  const filteredOrders = getFilteredOrders();

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      {/* Header */}
      <LinearGradient
        colors={['#d97706', '#f59e0b']}
        style={{ paddingTop: insets.top + 12, paddingBottom: 20, paddingHorizontal: 24 }}
      >
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <Text style={{ color: '#ffffff', fontSize: 28, fontWeight: '800' }}>Orders</Text>
          <Pressable
            onPress={() => router.push('/history')}
            style={{
              width: 42,
              height: 42,
              borderRadius: 14,
              backgroundColor: 'rgba(255,255,255,0.2)',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Ionicons name="time-outline" size={22} color="#fff" />
          </Pressable>
        </View>

        {/* Tabs */}
        <View style={{ flexDirection: 'row', backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 14, padding: 4 }}>
          {tabs.map((tab) => {
            const isActive = tab.key === activeTab;
            return (
              <Pressable
                key={tab.key}
                onPress={() => setActiveTab(tab.key)}
                style={{
                  flex: 1,
                  paddingVertical: 10,
                  borderRadius: 11,
                  alignItems: 'center',
                  backgroundColor: isActive ? '#ffffff' : 'transparent',
                  shadowColor: isActive ? '#000' : 'transparent',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: isActive ? 0.1 : 0,
                  shadowRadius: 4,
                  elevation: isActive ? 3 : 0,
                }}
              >
                <Text
                  style={{
                    color: isActive ? theme.primary : 'rgba(255,255,255,0.8)',
                    fontWeight: '700',
                    fontSize: 14,
                  }}
                >
                  {tab.label} ({tab.count})
                </Text>
              </Pressable>
            );
          })}
        </View>
      </LinearGradient>

      {/* Orders List */}
      <ScrollView
        contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} tintColor={theme.primary} />}
        showsVerticalScrollIndicator={false}
      >
        {isLoading ? (
          <View style={{ gap: 16 }}>
            {[1, 2, 3].map((i) => (
              <View key={i} style={{ backgroundColor: theme.surface, borderRadius: 20, padding: 16 }}>
                <View style={{ flexDirection: 'row', gap: 12, marginBottom: 16 }}>
                  <Skeleton width={48} height={48} borderRadius={14} />
                  <View style={{ flex: 1, gap: 6 }}>
                    <Skeleton width="60%" height={18} />
                    <Skeleton width="40%" height={14} />
                  </View>
                </View>
                <Skeleton width="100%" height={40} />
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 }}>
                  <Skeleton width={80} height={14} />
                  <Skeleton width={60} height={20} />
                </View>
              </View>
            ))}
          </View>
        ) : filteredOrders.length === 0 ? (
          <View style={{ alignItems: 'center', paddingTop: 60 }}>
            <View
              style={{
                width: 80,
                height: 80,
                borderRadius: 40,
                backgroundColor: theme.warningLight,
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 20,
              }}
            >
              <Ionicons
                name={activeTab === 'available' ? 'cube-outline' : activeTab === 'active' ? 'navigate-outline' : 'checkmark-done'}
                size={36}
                color={theme.primary}
              />
            </View>
            <Text style={{ color: theme.text, fontSize: 20, fontWeight: '700', marginBottom: 8 }}>
              {activeTab === 'available' ? 'No Available Orders' : activeTab === 'active' ? 'No Active Deliveries' : 'No Completed Orders'}
            </Text>
            <Text style={{ color: theme.textSecondary, fontSize: 15, textAlign: 'center', maxWidth: 260 }}>
              {activeTab === 'available'
                ? 'New orders will appear here. Stay online to receive them!'
                : activeTab === 'active'
                ? 'Accept an order to get started with your delivery.'
                : 'Your completed deliveries will show up here.'}
            </Text>
          </View>
        ) : (
          filteredOrders.map((order, index) => (
            <OrderCard key={order.id} order={order} onPress={() => router.push(`/order/${order.id}`)} index={index} />
          ))
        )}
      </ScrollView>
    </View>
  );
}