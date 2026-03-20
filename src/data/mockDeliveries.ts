import { DeliveryItem } from '../types/app';

export const mockDeliveries: DeliveryItem[] = [
  {
    id: '1',
    orderId: 'ORD-1001',
    customerName: 'Ayesha Khan',
    address: 'Street 12, Johar Town, Lahore',
    status: 'pending',
    latitude: 31.4756,
    longitude: 74.2728,
    trafficLevel: 2,
  },
  {
    id: '2',
    orderId: 'ORD-1002',
    customerName: 'Bilal Ahmed',
    address: 'Block C, DHA Phase 5, Lahore',
    status: 'pending',
    latitude: 31.4563,
    longitude: 74.3851,
    trafficLevel: 3,
  },
  {
    id: '3',
    orderId: 'ORD-1003',
    customerName: 'Hina Tariq',
    address: 'Iqbal Avenue, Lahore',
    status: 'pending',
    latitude: 31.5204,
    longitude: 74.3587,
    trafficLevel: 1,
  },
];

