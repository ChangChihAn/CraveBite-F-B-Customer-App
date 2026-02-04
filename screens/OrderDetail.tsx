import React from 'react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { ListItem } from '../components/ListItem';
import { ArrowLeft, MapPin, Calendar, CheckCircle2, ShoppingBag, RotateCcw, HelpCircle } from 'lucide-react';
import { PRODUCTS } from '../mockData';

interface OrderDetailProps {
  onBack: () => void;
}

export const OrderDetail: React.FC<OrderDetailProps> = ({ onBack }) => {
  // Mock Data for the view
  const order = {
    id: "#8821-9920",
    date: "Feb 24, 2024 • 12:30 PM",
    status: "completed",
    branch: "Downtown Hub",
    address: "123 Main St, New York, NY",
    items: [
      { ...PRODUCTS[0], quantity: 1 },
      { ...PRODUCTS[5], quantity: 2 },
      { ...PRODUCTS[6], quantity: 1 }
    ],
    subtotal: 35.50,
    tax: 2.84,
    total: 38.34
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'completed': return <Badge variant="success" className="px-3 py-1 text-sm"><CheckCircle2 size={14} className="mr-1 inline"/> Completed</Badge>;
      case 'processing': return <Badge variant="warning">Processing</Badge>;
      case 'cancelled': return <Badge variant="error">Cancelled</Badge>;
      default: return <Badge variant="neutral">{status}</Badge>;
    }
  };

  return (
    <div className="flex flex-col h-full bg-gray-50 animate-in slide-in-from-right">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-4 border-b border-slate-100 sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-slate-100 text-slate-600 transition-colors">
            <ArrowLeft size={20} />
          </button>
          <div className="flex-1 text-center pr-8">
            <h1 className="text-lg font-bold text-slate-900">Order Details</h1>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 py-6 pb-safe">
        
        {/* Status & ID */}
        <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center text-green-600 mb-4 ring-4 ring-white shadow-sm">
                <ShoppingBag size={28} />
            </div>
            {getStatusBadge(order.status)}
            <h2 className="text-2xl font-bold text-slate-900 mt-3 mb-1">{order.total.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}</h2>
            <p className="text-slate-500 text-sm font-medium">{order.date}</p>
        </div>

        {/* Info Cards */}
        <div className="space-y-4 mb-8">
            <Card padding="md" className="flex flex-col gap-4">
                <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-500 shrink-0">
                        <MapPin size={16} />
                    </div>
                    <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Pickup Location</p>
                        <p className="font-semibold text-slate-900 text-sm mt-0.5">{order.branch}</p>
                        <p className="text-slate-500 text-xs mt-0.5">{order.address}</p>
                    </div>
                </div>
                <div className="w-full h-px bg-slate-50"></div>
                <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-500 shrink-0">
                        <Calendar size={16} />
                    </div>
                    <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Order ID</p>
                        <p className="font-semibold text-slate-900 text-sm mt-0.5">{order.id}</p>
                    </div>
                </div>
            </Card>
        </div>

        {/* Order Items */}
        <div className="mb-8">
            <h3 className="font-bold text-slate-900 text-sm mb-3 px-1">Order Items</h3>
            <div className="space-y-3">
                {order.items.map((item, idx) => (
                    <ListItem 
                        key={idx}
                        className="py-3"
                        icon={
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-full" />
                        }
                        title={item.name}
                        subtitle={`${item.quantity}x $${item.price.toFixed(2)}`}
                        rightElement={
                            <span className="font-semibold text-slate-900 text-sm">
                                ${(item.quantity * item.price).toFixed(2)}
                            </span>
                        }
                    />
                ))}
            </div>
        </div>

        {/* Bill Details */}
        <div className="mb-8">
            <h3 className="font-bold text-slate-900 text-sm mb-3 px-1">Payment Summary</h3>
            <Card padding="md" className="space-y-3 bg-slate-50 border-slate-100">
                <div className="flex justify-between text-sm text-slate-500">
                    <span>Subtotal</span>
                    <span>${order.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-slate-500">
                    <span>Tax</span>
                    <span>${order.tax.toFixed(2)}</span>
                </div>
                 <div className="w-full h-px bg-slate-200"></div>
                <div className="flex justify-between text-base font-bold text-slate-900">
                    <span>Total Paid</span>
                    <span>${order.total.toFixed(2)}</span>
                </div>
            </Card>
        </div>

        {/* Actions */}
        <div className="space-y-3">
            <Button fullWidth variant="primary" className="gap-2">
                <RotateCcw size={18} /> Reorder
            </Button>
            <Button fullWidth variant="ghost" className="gap-2">
                <HelpCircle size={18} /> Need Help?
            </Button>
        </div>
      </div>
    </div>
  );
};