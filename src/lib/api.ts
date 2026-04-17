export type OrderStatus = 'Pending' | 'Packed' | 'Shipped' | 'Delivered';

export interface Order {
  id: string;
  email: string;
  status: OrderStatus;
  date: string;
  items: string[];
}

export const mockOrders: Order[] = [
  {
    id: "ORD123",
    email: "test@gmail.com",
    status: "Shipped",
    date: "2026-04-10",
    items: ["T-shirt", "Running Shoes"]
  },
  {
    id: "ORD124",
    email: "test@gmail.com",
    status: "Pending",
    date: "2026-04-16",
    items: ["Wireless Earbuds"]
  },
  {
    id: "ORD125",
    email: "test@gmail.com",
    status: "Delivered",
    date: "2026-04-01",
    items: ["Smart Watch", "Screen Protector"]
  },
  {
    id: "ORD126",
    email: "hello@example.com",
    status: "Packed",
    date: "2026-04-15",
    items: ["Mechanical Keyboard", "Wrist Rest"]
  },
  {
    id: "ORD127",
    email: "test@gmail.com",
    status: "Packed",
    date: "2026-04-14",
    items: ["Coffee Mugs (Set of 4)", "French Press"]
  },
  {
    id: "ORD128",
    email: "test@gmail.com",
    status: "Shipped",
    date: "2026-04-05",
    items: ["Desk Lamp", "LED Bulbs", "Extension Cord"]
  },
  {
    id: "ORD129",
    email: "jane.doe@gmail.com",
    status: "Delivered",
    date: "2026-03-20",
    items: ["Yoga Mat", "Dumbbells 5kg"]
  },
  {
    id: "ORD130",
    email: "test@gmail.com",
    status: "Delivered",
    date: "2026-02-28",
    items: ["Gaming Mouse", "Mousepad XXL"]
  },
  {
    id: "ORD131",
    email: "test@gmail.com",
    status: "Pending",
    date: "2026-04-17",
    items: ["Protein Powder (Vanilla)", "Shaker Bottle"]
  },
  {
    id: "ORD132",
    email: "test@gmail.com",
    status: "Shipped",
    date: "2026-04-12",
    items: ["Books (3x Fiction)", "Bookmarks"]
  }
];

export async function fetchOrdersByEmail(email: string): Promise<Order[]> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 800));
  return mockOrders.filter(o => o.email.toLowerCase() === email.toLowerCase());
}

export async function fetchOrderById(id: string): Promise<Order | null> {
  await new Promise(resolve => setTimeout(resolve, 500));
  return mockOrders.find(o => o.id === id) || null;
}
