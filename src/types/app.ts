export type DeliveryStatus = 'pending' | 'delivered';

export type DeliveryItem = {
  id: string;
  orderId: string;
  customerName: string;
  address: string;
  status: DeliveryStatus;
  latitude: number;
  longitude: number;
  trafficLevel: 1 | 2 | 3;
};

export type UserProfile = {
  email: string;
  phoneNumber?: string;
  phoneVerified: boolean;
};

