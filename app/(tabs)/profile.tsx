import React, { useRef, useEffect } from 'react';
import { View, Text, ScrollView, Pressable, Animated, Switch, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useTheme } from '@/hooks/useTheme';
import { useAuthStore } from '@/store/useAuthStore';
import { useStore } from '@/store/useStore';
import { Card } from '@/components/ui/Card';
import { StatusIndicator } from '@/components/ui/StatusIndicator';

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const theme = useTheme();
  const { driver, logout } = useAuthStore();
  const { isOnline, setOnline } = useStore();

  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }).start();
  }, []);

  const handleLogout = () => {
    Alert.alert('Log Out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log Out', style: 'destructive', onPress: () => { logout(); router.replace('/'); } },
    ]);
  };

  const menuSections = [
    {
      title: 'Account',
      items: [
        { icon: 'person-outline', label: 'Personal Information', onPress: () => {} },
        { icon: 'car-outline', label: 'Vehicle Details', subtitle: driver?.vehicleType || 'Flatbed Truck', onPress: () => {} },
        { icon: 'document-text-outline', label: 'Documents & License', onPress: () => {} },
      ],
    },
    {
      title: 'Preferences',
      items: [
        { icon: 'notifications-outline', label: 'Notifications', onPress: () => {} },
        { icon: 'moon-outline', label: 'Dark Mode', subtitle: 'System Default', onPress: () => {} },
        { icon: 'language-outline', label: 'Language', subtitle: 'English', onPress: () => {} },
      ],
    },
    {
      title: 'Support',
      items: [
        { icon: 'chatbubble-ellipses-outline', label: 'Help & Support', onPress: () => {} },
        { icon: 'shield-checkmark-outline', label: 'Safety Center', onPress: () => {} },
        { icon: 'information-circle-outline', label: 'About HaulPro', onPress: () => {} },
      ],
    },
  ];

  const currentDriver = driver || {
    name: 'Marcus Johnson',
    email: 'marcus.johnson@haulpro.com',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    vehicleType: 'Flatbed Truck',
    vehiclePlate: 'HP-4521-TX',
    rating: 4.87,
    totalDeliveries: 847,
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <ScrollView showsVerticalScrollIndicator={false} bounces={true}>
        {/* Profile Header */}
        <LinearGradient
          colors={['#92400e', '#b45309', '#d97706']}
          style={{ paddingTop: insets.top + 16, paddingBottom: 32, paddingHorizontal: 24 }}
        >
          <Text style={{ color: '#ffffff', fontSize: 28, fontWeight: '800', marginBottom: 24 }}>Profile</Text>

          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
            <View style={{ position: 'relative' }}>
              <Image
                source={{ uri: currentDriver.avatar }}
                style={{ width: 74, height: 74, borderRadius: 24, borderWidth: 3, borderColor: 'rgba(255,255,255,0.3)' }}
                contentFit="cover"
              />
              <View style={{ position: 'absolute', bottom: -2, right: -2 }}>
                <StatusIndicator isActive={isOnline} size={14} />
              </View>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ color: '#ffffff', fontSize: 22, fontWeight: '700' }}>{currentDriver.name}</Text>
              <Text style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14, marginTop: 2 }}>{currentDriver.email}</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 8 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                  <Ionicons name="star" size={14} color="#fbbf24" />
                  <Text style={{ color: '#fbbf24', fontWeight: '700', fontSize: 14 }}>{currentDriver.rating}</Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                  <Ionicons name="cube" size={14} color="rgba(255,255,255,0.7)" />
                  <Text style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13 }}>{currentDriver.totalDeliveries} deliveries</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Online Toggle */}
          <View
            style={{
              marginTop: 20,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              backgroundColor: 'rgba(255,255,255,0.12)',
              borderRadius: 16,
              padding: 16,
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: isOnline ? 'rgba(34,197,94,0.2)' : 'rgba(255,255,255,0.1)', alignItems: 'center', justifyContent: 'center' }}>
                <Ionicons name={isOnline ? 'radio' : 'radio-outline'} size={20} color={isOnline ? '#22c55e' : 'rgba(255,255,255,0.5)'} />
              </View>
              <View>
                <Text style={{ color: '#ffffff', fontWeight: '700', fontSize: 15 }}>Availability</Text>
                <Text style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12 }}>{isOnline ? 'Receiving orders' : 'Not receiving orders'}</Text>
              </View>
            </View>
            <Switch
              value={isOnline}
              onValueChange={setOnline}
              trackColor={{ false: 'rgba(255,255,255,0.2)', true: 'rgba(34,197,94,0.5)' }}
              thumbColor={isOnline ? '#22c55e' : '#ffffff'}
            />
          </View>
        </LinearGradient>

        {/* Vehicle Info Card */}
        <Animated.View style={{ opacity: fadeAnim, paddingHorizontal: 20, marginTop: -10 }}>
          <Card elevated style={{ marginBottom: 8 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
              <View style={{ width: 50, height: 50, borderRadius: 16, backgroundColor: theme.warningLight, alignItems: 'center', justifyContent: 'center' }}>
                <MaterialCommunityIcons name="truck-flatbed" size={26} color={theme.primary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ color: theme.text, fontSize: 16, fontWeight: '700' }}>{currentDriver.vehicleType}</Text>
                <Text style={{ color: theme.textSecondary, fontSize: 13, marginTop: 2 }}>Plate: {currentDriver.vehiclePlate}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={theme.textTertiary} />
            </View>
          </Card>
        </Animated.View>

        {/* Menu Sections */}
        <Animated.View style={{ opacity: fadeAnim, paddingHorizontal: 20, paddingTop: 12, paddingBottom: 40 }}>
          {menuSections.map((section) => (
            <View key={section.title} style={{ marginBottom: 24 }}>
              <Text style={{ color: theme.textTertiary, fontSize: 12, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10, marginLeft: 4 }}>
                {section.title}
              </Text>
              <Card padding={0}>
                {section.items.map((item, index) => (
                  <Pressable
                    key={item.label}
                    onPress={item.onPress}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      padding: 16,
                      borderBottomWidth: index < section.items.length - 1 ? 1 : 0,
                      borderBottomColor: theme.borderLight,
                    }}
                  >
                    <View style={{ width: 38, height: 38, borderRadius: 10, backgroundColor: theme.warningLight, alignItems: 'center', justifyContent: 'center' }}>
                      <Ionicons name={item.icon as any} size={20} color={theme.primary} />
                    </View>
                    <View style={{ flex: 1, marginLeft: 14 }}>
                      <Text style={{ color: theme.text, fontSize: 15, fontWeight: '600' }}>{item.label}</Text>
                      {item.subtitle && <Text style={{ color: theme.textTertiary, fontSize: 12, marginTop: 1 }}>{item.subtitle}</Text>}
                    </View>
                    <Ionicons name="chevron-forward" size={18} color={theme.textTertiary} />
                  </Pressable>
                ))}
              </Card>
            </View>
          ))}

          {/* Logout */}
          <Pressable
            onPress={handleLogout}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              paddingVertical: 16,
              backgroundColor: theme.errorLight,
              borderRadius: 16,
            }}
          >
            <Ionicons name="log-out-outline" size={20} color={theme.error} />
            <Text style={{ color: theme.error, fontSize: 16, fontWeight: '700' }}>Log Out</Text>
          </Pressable>
        </Animated.View>
      </ScrollView>
    </View>
  );
}