'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { fetchOrderById, Order } from '@/lib/api';
import { ArrowLeft, MessageCircle, Package, CheckCircle2, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { use } from 'react';

const STEPS = ['Ordered', 'Packed', 'Shipped', 'Delivered'];

export default function OrderDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const unwrappedParams = use(params);
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function loadOrder() {
      try {
        const data = await fetchOrderById(unwrappedParams.id);
        if (!data) {
          router.push('/orders');
        } else {
          setOrder(data);
        }
      } catch (error) {
        console.error("Failed to load order");
      } finally {
        setLoading(false);
      }
    }

    loadOrder();
  }, [unwrappedParams.id, router]);

  if (loading || !order) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-50 h-full">
        <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  const currentStepIndex = STEPS.indexOf(order.status);
  const supportNumber = '1234567890';
  const whatsappUrl = `https://wa.me/${supportNumber}?text=${encodeURIComponent(`Hi, I have a query regarding my order: ${order.id}`)}`;

  return (
    <div className="flex-1 flex flex-col bg-gray-50 h-full relative overflow-hidden">
      {/* Header */}
      <div className="bg-white px-6 pt-6 pb-6 relative z-10 shadow-sm rounded-b-[32px]">
        <div className="flex items-center mb-6">
          <button 
            onClick={() => router.back()}
            className="w-10 h-10 -ml-2 bg-transparent hover:bg-gray-100 rounded-full flex items-center justify-center text-gray-700 transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-bold text-gray-900 ml-2">Order Details</h1>
        </div>
        
        <div className="flex justify-between items-end">
          <div>
            <p className="text-xs font-bold tracking-wider text-gray-400 uppercase mb-1">Order ID</p>
            <h2 className="text-2xl font-bold text-gray-900">{order.id}</h2>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500 mb-1">Ordered on</p>
            <p className="font-medium text-gray-900 text-sm">
              {new Date(order.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-6 pt-6 pb-24">
        {/* Progress Stepper */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100/50 mb-6">
          <h3 className="font-semibold text-gray-900 mb-6 flex items-center">
            <Package className="w-5 h-5 mr-2 text-primary" />
            Tracking Status
          </h3>
          
          <div className="relative pl-4 space-y-8">
            {/* Vertical Line */}
            <div className="absolute left-[23px] top-2 bottom-2 w-0.5 bg-gray-100 rounded-full" />
            {currentStepIndex > 0 && (
              <motion.div 
                initial={{ height: 0 }}
                animate={{ height: `${(currentStepIndex / (STEPS.length - 1)) * 100}%` }}
                className="absolute left-[23px] top-2 w-0.5 bg-primary rounded-full origin-top" 
                transition={{ duration: 1, delay: 0.2 }}
              />
            )}

            {STEPS.map((step, index) => {
              const isCompleted = index <= currentStepIndex;
              const isCurrent = index === currentStepIndex;
              
              return (
                <div key={step} className="relative flex items-center">
                  <div className={`w-4 h-4 rounded-full border-2 z-10 flex items-center justify-center bg-white ${isCompleted ? 'border-primary' : 'border-gray-200'}`}>
                    {isCompleted && <div className={`w-2 h-2 rounded-full ${isCurrent ? 'bg-primary animate-pulse' : 'bg-primary'}`} />}
                  </div>
                  <div className="ml-6 flex-1">
                    <p className={`font-medium ${isCompleted ? 'text-gray-900' : 'text-gray-400'}`}>
                      {step}
                    </p>
                    {isCurrent && (
                      <p className="text-xs text-gray-500 mt-1">
                        {step === 'Delivered' ? 'Your package has arrived!' : `Your package is currently ${step.toLowerCase()}`}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Items List */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100/50 mb-8">
          <h3 className="font-semibold text-gray-900 mb-4">Items in shipment</h3>
          <ul className="space-y-3">
            {order.items.map((item, idx) => (
              <li key={idx} className="flex items-center text-gray-700 bg-gray-50 p-3 rounded-xl text-sm">
                <CheckCircle2 className="w-4 h-4 text-secondary mr-3 flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* WhatsApp Button Fixed Bottom */}
      <div className="absolute bottom-6 left-6 right-6">
        <a 
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="bg-[#25D366] text-white rounded-2xl p-4 flex items-center justify-center shadow-lg font-semibold space-x-2"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Support on WhatsApp</span>
          </motion.div>
        </a>
      </div>
    </div>
  );
}
