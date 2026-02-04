import React from 'react';
import { ArrowLeft, ShoppingBag, ChevronRight, Clock } from 'lucide-react';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';

interface OrderHistoryProps {
  onBack: () => void;
  onOrderClick: (orderId: string) => void;
}

export const OrderHistory: React.FC<OrderHistoryProps> = ({ onBack, onOrderClick }) => {
  // Mock Data
  const orders = [
    { id: '8821-9920', date: 'Feb 24, 2024', total: 38.34, status: 'completed', items: 3 },
    { id: '8821-9919', date: 'Feb 20, 2024', total: 12.50, status: 'completed', items: 1 },
    { id: '8821-9915', date: 'Feb 14, 2024', total: 45.00, status: 'cancelled', items: 4 },
    { id: '8821-9800', date: 'Feb 01, 2024', total: 22.10, status: 'completed', items: 2 },
  ];

  return (
    <div className="flex flex-col h-full bg-gray-50 animate-in slide-in-from-right">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-4 border-b border-slate-100 sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-slate-100 text-slate-600 transition-colors">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-xl font-bold text-slate-900">Order History</h1>
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
        {orders.map((order) => (
          <Card 
            key={order.id} 
            onClick={() => onOrderClick(order.id)}
            className="flex items-center justify-between group"
          >
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                order.status === 'completed' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
              }`}>
                <ShoppingBag size={20} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm">Order #{order.id}</h3>
                <div className="flex items-center gap-2 mt-1">
                   <span className="text-xs text-slate-500">{order.date}</span>
                   <span className="text-slate-300">•</span>
                   <span className="text-xs font-medium text-slate-700">${order.total.toFixed(2)}</span>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col items-end gap-2">
                 <Badge variant={order.status === 'completed' ? 'success' : 'error'} size="sm">
                    {order.status}
                 </Badge>
                 <span className="text-[10px] text-slate-400">{order.items} items</span>
            </div>
          </Card>
        ))}

        <div className="text-center py-8">
            <p className="text-xs text-slate-400">Showing last 30 days</p>
        </div>
      </div>
    </div>
  );
};