import { create } from 'zustand';
import { Order, OrderStatus, Earnings, WeeklyStats, DailyEarnings } from '@/types';

const mockOrders: Order[] = [
  {
    id: 'ord_001',
    orderNumber: 'HP-2024-001',
    status: 'pending_assignment',
    pickupAddress: '4521 Industrial Blvd, Houston, TX 77023',
    pickupLat: 29.7215,
    pickupLng: -95.3198,
    destinationAddress: '1800 Main St, Dallas, TX 75201',
    destLat: 32.7872,
    destLng: -96.7985,
    materialType: 'Portland Cement',
    materialCategory: 'cement',
    weight: 4.5,
    specialInstructions: 'Keep dry. Stack no more than 3 pallets high. Forklift available at destination.',
    estimatedEarnings: 485.00,
    estimatedDistance: 239,
    estimatedDuration: 210,
    customerName: 'BuildRight Construction',
    customerPhone: '+1 (555) 891-2345',
    customerAvatar: 'https://ui-avatars.com/api/?name=BuildRight+Construction&background=d97706&color=fff&size=200',
    assignedDriver: null,
    createdAt: '2024-01-15T08:30:00Z',
    acceptedAt: null,
    pickedUpAt: null,
    completedAt: null,
  },
  {
    id: 'ord_002',
    orderNumber: 'HP-2024-002',
    status: 'accepted',
    pickupAddress: '2900 Quarry Rd, Austin, TX 78745',
    pickupLat: 30.1975,
    pickupLng: -97.7689,
    destinationAddress: '550 River Walk, San Antonio, TX 78205',
    destLat: 29.4241,
    destLng: -98.4936,
    materialType: 'Crushed Limestone',
    materialCategory: 'aggregate',
    weight: 8.2,
    specialInstructions: 'Dump truck delivery. Spread on site if possible. Contact foreman on arrival.',
    estimatedEarnings: 320.00,
    estimatedDistance: 79,
    estimatedDuration: 85,
    customerName: 'Apex Builders LLC',
    customerPhone: '+1 (555) 456-7890',
    customerAvatar: 'https://ui-avatars.com/api/?name=Apex+Builders&background=ea580c&color=fff&size=200',
    assignedDriver: 'drv_001',
    createdAt: '2024-01-15T09:15:00Z',
    acceptedAt: '2024-01-15T09:20:00Z',
    pickedUpAt: null,
    completedAt: null,
  },
  {
    id: 'ord_003',
    orderNumber: 'HP-2024-003',
    status: 'in_transit',
    pickupAddress: '780 Steel Mill Dr, Baytown, TX 77520',
    pickupLat: 29.7355,
    pickupLng: -94.9774,
    destinationAddress: '200 Construction Ave, Galveston, TX 77550',
    destLat: 29.3013,
    destLng: -94.7977,
    materialType: 'Structural Steel Beams',
    materialCategory: 'steel',
    weight: 6.8,
    specialInstructions: 'Oversized load permit required. Escort vehicle needed. Deliver before 5PM.',
    estimatedEarnings: 750.00,
    estimatedDistance: 62,
    estimatedDuration: 75,
    customerName: 'Gulf Coast Steel Works',
    customerPhone: '+1 (555) 321-6789',
    customerAvatar: 'https://ui-avatars.com/api/?name=Gulf+Coast+Steel&background=b45309&color=fff&size=200',
    assignedDriver: 'drv_001',
    createdAt: '2024-01-15T06:00:00Z',
    acceptedAt: '2024-01-15T06:10:00Z',
    pickedUpAt: '2024-01-15T07:30:00Z',
    completedAt: null,
  },
  {
    id: 'ord_004',
    orderNumber: 'HP-2024-004',
    status: 'completed',
    pickupAddress: '1200 Lumber Yard Ln, Conroe, TX 77301',
    pickupLat: 30.3119,
    pickupLng: -95.4561,
    destinationAddress: '8500 Katy Fwy, Houston, TX 77024',
    destLat: 29.7795,
    destLng: -95.4776,
    materialType: 'Treated Lumber',
    materialCategory: 'wood',
    weight: 3.2,
    specialInstructions: 'Bundle straps required. Do not expose to rain.',
    estimatedEarnings: 195.00,
    estimatedDistance: 45,
    estimatedDuration: 55,
    customerName: 'HomeFirst Renovations',
    customerPhone: '+1 (555) 654-3210',
    customerAvatar: 'https://ui-avatars.com/api/?name=HomeFirst+Renovations&background=92400e&color=fff&size=200',
    assignedDriver: 'drv_001',
    createdAt: '2024-01-14T10:00:00Z',
    acceptedAt: '2024-01-14T10:05:00Z',
    pickedUpAt: '2024-01-14T11:00:00Z',
    completedAt: '2024-01-14T12:30:00Z',
  },
  {
    id: 'ord_005',
    orderNumber: 'HP-2024-005',
    status: 'pending_assignment',
    pickupAddress: '3400 Pipe Works Ave, Pasadena, TX 77501',
    pickupLat: 29.6911,
    pickupLng: -95.2091,
    destinationAddress: '6700 Westheimer Rd, Houston, TX 77057',
    destLat: 29.7378,
    destLng: -95.4773,
    materialType: 'PVC Pipes & Fittings',
    materialCategory: 'plumbing',
    weight: 2.1,
    specialInstructions: 'Fragile fittings on top. Handle with care. Loading dock available.',
    estimatedEarnings: 165.00,
    estimatedDistance: 28,
    estimatedDuration: 40,
    customerName: 'Metro Plumbing Supply',
    customerPhone: '+1 (555) 789-0123',
    customerAvatar: 'https://ui-avatars.com/api/?name=Metro+Plumbing&background=f59e0b&color=fff&size=200',
    assignedDriver: null,
    createdAt: '2024-01-15T11:00:00Z',
    acceptedAt: null,
    pickedUpAt: null,
    completedAt: null,
  },
  {
    id: 'ord_006',
    orderNumber: 'HP-2024-006',
    status: 'completed',
    pickupAddress: '900 Brick Factory Rd, Brenham, TX 77833',
    pickupLat: 30.1669,
    pickupLng: -96.3977,
    destinationAddress: '2100 Post Oak Blvd, Houston, TX 77056',
    destLat: 29.7374,
    destLng: -95.4613,
    materialType: 'Clay Bricks',
    materialCategory: 'masonry',
    weight: 7.5,
    specialInstructions: 'Palletized delivery. Use crane for unloading. Site manager: Tom, ext. 205.',
    estimatedEarnings: 410.00,
    estimatedDistance: 93,
    estimatedDuration: 105,
    customerName: 'Heritage Homes Inc',
    customerPhone: '+1 (555) 234-5670',
    customerAvatar: 'https://ui-avatars.com/api/?name=Heritage+Homes&background=c2410c&color=fff&size=200',
    assignedDriver: 'drv_001',
    createdAt: '2024-01-13T07:00:00Z',
    acceptedAt: '2024-01-13T07:10:00Z',
    pickedUpAt: '2024-01-13T08:15:00Z',
    completedAt: '2024-01-13T10:45:00Z',
  },
];

const mockEarnings: Earnings[] = [
  { id: 'earn_001', driverId: 'drv_001', orderId: 'ord_004', orderNumber: 'HP-2024-004', amount: 195.00, date: '2024-01-14', paymentStatus: 'paid', materialType: 'Treated Lumber', distance: 45 },
  { id: 'earn_002', driverId: 'drv_001', orderId: 'ord_006', orderNumber: 'HP-2024-006', amount: 410.00, date: '2024-01-13', paymentStatus: 'paid', materialType: 'Clay Bricks', distance: 93 },
  { id: 'earn_003', driverId: 'drv_001', orderId: 'ord_003', orderNumber: 'HP-2024-003', amount: 750.00, date: '2024-01-15', paymentStatus: 'pending', materialType: 'Structural Steel', distance: 62 },
  { id: 'earn_004', driverId: 'drv_001', orderId: 'ord_007', orderNumber: 'HP-2024-007', amount: 285.00, date: '2024-01-12', paymentStatus: 'paid', materialType: 'Rebar', distance: 54 },
  { id: 'earn_005', driverId: 'drv_001', orderId: 'ord_008', orderNumber: 'HP-2024-008', amount: 520.00, date: '2024-01-11', paymentStatus: 'paid', materialType: 'Concrete Mix', distance: 112 },
  { id: 'earn_006', driverId: 'drv_001', orderId: 'ord_009', orderNumber: 'HP-2024-009', amount: 175.00, date: '2024-01-10', paymentStatus: 'paid', materialType: 'Sand', distance: 32 },
  { id: 'earn_007', driverId: 'drv_001', orderId: 'ord_010', orderNumber: 'HP-2024-010', amount: 340.00, date: '2024-01-10', paymentStatus: 'paid', materialType: 'Drywall', distance: 67 },
];

const mockWeeklyStats: WeeklyStats = {
  totalEarnings: 2675.00,
  totalDeliveries: 7,
  totalDistance: 465,
  totalHours: 34.5,
  averageRating: 4.87,
  dailyEarnings: [
    { date: '2024-01-09', amount: 0, deliveries: 0 },
    { date: '2024-01-10', amount: 515, deliveries: 2 },
    { date: '2024-01-11', amount: 520, deliveries: 1 },
    { date: '2024-01-12', amount: 285, deliveries: 1 },
    { date: '2024-01-13', amount: 410, deliveries: 1 },
    { date: '2024-01-14', amount: 195, deliveries: 1 },
    { date: '2024-01-15', amount: 750, deliveries: 1 },
  ],
};

interface StoreState {
  orders: Order[];
  activeOrders: Order[];
  completedOrders: Order[];
  earnings: Earnings[];
  weeklyStats: WeeklyStats;
  isOnline: boolean;
  isLoading: boolean;
  selectedOrder: Order | null;

  setOnline: (online: boolean) => void;
  selectOrder: (order: Order | null) => void;
  acceptOrder: (orderId: string) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  refreshOrders: () => Promise<void>;
}

export const useStore = create<StoreState>((set, get) => ({
  orders: mockOrders,
  activeOrders: mockOrders.filter((o) =>
    ['accepted', 'en_route_to_pickup', 'at_pickup', 'pickup_confirmed', 'in_transit', 'at_destination'].includes(o.status)
  ),
  completedOrders: mockOrders.filter((o) => o.status === 'completed'),
  earnings: mockEarnings,
  weeklyStats: mockWeeklyStats,
  isOnline: true,
  isLoading: false,
  selectedOrder: null,

  setOnline: (online) => set({ isOnline: online }),

  selectOrder: (order) => set({ selectedOrder: order }),

  acceptOrder: (orderId) => {
    set((state) => {
      const orders = state.orders.map((o) =>
        o.id === orderId
          ? { ...o, status: 'accepted' as OrderStatus, assignedDriver: 'drv_001', acceptedAt: new Date().toISOString() }
          : o
      );
      return {
        orders,
        activeOrders: orders.filter((o) =>
          ['accepted', 'en_route_to_pickup', 'at_pickup', 'pickup_confirmed', 'in_transit', 'at_destination'].includes(o.status)
        ),
      };
    });
  },

  updateOrderStatus: (orderId, status) => {
    set((state) => {
      const now = new Date().toISOString();
      const orders = state.orders.map((o) => {
        if (o.id !== orderId) return o;
        const updates: Partial<Order> = { status };
        if (status === 'pickup_confirmed') updates.pickedUpAt = now;
        if (status === 'completed') updates.completedAt = now;
        return { ...o, ...updates };
      });
      return {
        orders,
        activeOrders: orders.filter((o) =>
          ['accepted', 'en_route_to_pickup', 'at_pickup', 'pickup_confirmed', 'in_transit', 'at_destination'].includes(o.status)
        ),
        completedOrders: orders.filter((o) => o.status === 'completed'),
        selectedOrder: state.selectedOrder?.id === orderId
          ? { ...state.selectedOrder, status, ...(status === 'completed' ? { completedAt: now } : {}) }
          : state.selectedOrder,
      };
    });
  },

  refreshOrders: async () => {
    set({ isLoading: true });
    await new Promise((res) => setTimeout(res, 1000));
    set({ isLoading: false });
  },
}));