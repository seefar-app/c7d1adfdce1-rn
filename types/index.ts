export type OrderStatus =
  | 'pending_assignment'
  | 'accepted'
  | 'en_route_to_pickup'
  | 'at_pickup'
  | 'pickup_confirmed'
  | 'in_transit'
  | 'at_destination'
  | 'delivery_confirmed'
  | 'completed'
  | 'cancelled';

export interface Driver {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  licenseNumber: string;
  vehicleType: string;
  vehiclePlate: string;
  vehicleCapacity: number;
  rating: number;
  totalDeliveries: number;
  isActive: boolean;
  isOnline: boolean;
  createdAt: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  pickupAddress: string;
  pickupLat: number;
  pickupLng: number;
  destinationAddress: string;
  destLat: number;
  destLng: number;
  materialType: string;
  materialCategory: string;
  weight: number;
  specialInstructions: string;
  estimatedEarnings: number;
  estimatedDistance: number;
  estimatedDuration: number;
  customerName: string;
  customerPhone: string;
  customerAvatar: string;
  assignedDriver: string | null;
  createdAt: string;
  acceptedAt: string | null;
  pickedUpAt: string | null;
  completedAt: string | null;
}

export interface Delivery {
  id: string;
  orderId: string;
  driverId: string;
  pickupPhotoUrl: string | null;
  deliveryPhotoUrl: string | null;
  startTime: string;
  endTime: string | null;
  actualWeight: number | null;
  notes: string;
  signature: string | null;
  status: OrderStatus;
}

export interface Earnings {
  id: string;
  driverId: string;
  orderId: string;
  orderNumber: string;
  amount: number;
  date: string;
  paymentStatus: 'pending' | 'processing' | 'paid';
  materialType: string;
  distance: number;
}

export interface Material {
  id: string;
  name: string;
  category: string;
  iconName: string;
  hazardous: boolean;
  specialHandling: string | null;
}

export interface DailyEarnings {
  date: string;
  amount: number;
  deliveries: number;
}

export interface WeeklyStats {
  totalEarnings: number;
  totalDeliveries: number;
  totalDistance: number;
  totalHours: number;
  averageRating: number;
  dailyEarnings: DailyEarnings[];
}