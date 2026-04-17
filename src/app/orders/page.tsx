'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { fetchOrdersByEmail, Order } from '@/lib/api';
import { PackageOpen, Headset, ChevronRight, LogOut, Package } from 'lucide-react';
import { motion } from 'framer-motion';

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const storedEmail = localStorage.getItem('trackly_user_email');
    if (!storedEmail) {
      router.push('/auth');
      return;
    }
    
    setEmail(storedEmail);
    
    async function loadOrders() {
      try {
        const data = await fetchOrdersByEmail(storedEmail as string);
        setOrders(data);
      } catch (error) {
        console.error("Failed to load orders");
      } finally {
        setLoading(false);
      }
    }

    loadOrders();
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('trackly_user_email');
    router.push('/auth');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Delivered': return 'bg-secondary/10 text-secondary border-secondary/20';
      case 'Shipped': return 'bg-blue-50 text-blue-600 border-blue-200';
      case 'Packed': return 'bg-purple-50 text-purple-600 border-purple-200';
      case 'Pending': default: return 'bg-orange-50 text-orange-600 border-orange-200';
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-50 h-full">
        <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-gray-50 h-full relative">
      {/* Header */}
      <div className="bg-white px-6 pt-8 pb-6 rounded-b-[32px] shadow-sm z-10 relative">
        <div className="flex justify-between items-center mb-6">
          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
            <Package className="w-5 h-5 text-primary" />
          </div>
          <button 
            onClick={handleLogout}
            className="w-10 h-10 bg-gray-50 hover:bg-gray-100 rounded-full flex items-center justify-center text-gray-500 transition-colors"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
        <h1 className="text-2xl font-bold text-gray-900">Your Orders</h1>
        <p className="text-gray-500 text-sm mt-1">{email}</p>
      </div>

      {/* Orders List */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-6 pt-6 pb-24">
        {orders.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center h-full text-center mt-10"
          >
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
              <PackageOpen className="w-10 h-10 text-gray-400" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">No orders found</h2>
            <p className="text-gray-500 mb-8 max-w-[250px]">
              We couldn't find any orders associated with your email address.
            </p>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {orders.map((order, index) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href={`/orders/${order.id}`}>
                  <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100/50 flex flex-col active:scale-[0.98] transition-transform hover:shadow-md cursor-pointer group">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <span className="text-xs font-bold tracking-wider text-gray-400 uppercase">Order ID</span>
                        <h3 className="font-semibold text-gray-900">{order.id}</h3>
                      </div>
                      <span className={`text-xs font-medium px-3 py-1 rounded-full border ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </div>
                    
                    <div className="flex items-center text-sm text-gray-500 mb-4">
                      <span className="mr-2">{new Date(order.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                      <span className="w-1 h-1 rounded-full bg-gray-300 mr-2"></span>
                      <span>{order.items.length} item{order.items.length > 1 ? 's' : ''}</span>
                    </div>

                    <div className="pt-4 border-t border-gray-50 flex items-center justify-between text-primary font-medium text-sm">
                      <span>View details</span>
                      <div className="w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                        <ChevronRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Support Footer */}
      <div className="absolute bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-gray-100 p-4 pb-6 sm:pb-4">
        <a 
          href="tel:+1234567890" 
          className="flex items-center justify-center space-x-2 text-gray-600 hover:text-primary transition-colors text-sm font-medium"
        >
          <Headset className="w-5 h-5" />
          <span>Need help? Call Support</span>
        </a>
      </div>
    </div>
  );
}
