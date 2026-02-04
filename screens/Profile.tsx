import React from 'react';
import { User } from '../types';
import { Settings, CreditCard, Heart, Clock, LogOut, ChevronRight } from 'lucide-react';
import { ListItem } from '../components/ListItem';
import { Badge } from '../components/Badge';

interface ProfileProps {
  user: User;
  onNavigateToOrderHistory?: () => void;
}

export const Profile: React.FC<ProfileProps> = ({ user, onNavigateToOrderHistory }) => {
  return (
    <div className="pb-10 pt-12">
      <div className="px-6 mb-8 flex flex-col items-center">
        <div className="relative mb-4">
          <img src={user.avatar} className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg" alt="Profile" />
          <div className="absolute bottom-0 right-0 bg-primary-500 p-1.5 rounded-full border-2 border-white">
            <Settings size={14} className="text-white" />
          </div>
        </div>
        <h1 className="text-xl font-bold text-slate-900">{user.name}</h1>
        <Badge variant="warning" className="mt-2">Gold Member</Badge>
      </div>

      {/* Stats */}
      <div className="px-6 grid grid-cols-2 gap-4 mb-8">
        <div className="bg-orange-50 p-4 rounded-2xl flex flex-col items-center justify-center text-center">
          <span className="text-2xl font-bold text-primary-600">{user.points}</span>
          <span className="text-xs font-semibold text-primary-800/60 uppercase tracking-wide mt-1">Points</span>
        </div>
        <div className="bg-blue-50 p-4 rounded-2xl flex flex-col items-center justify-center text-center">
          <span className="text-2xl font-bold text-blue-600">12</span>
          <span className="text-xs font-semibold text-blue-800/60 uppercase tracking-wide mt-1">Orders</span>
        </div>
      </div>

      {/* Menu List */}
      <div className="px-6 space-y-3">
        <ListItem 
          icon={<Heart size={20} />} 
          title="Favorites" 
          subtitle="24 items"
          onClick={() => {}}
        />
        <ListItem 
          icon={<CreditCard size={20} />} 
          title="Payment Methods" 
          subtitle="Visa ending in 4242"
          onClick={() => {}}
        />
        <ListItem 
          icon={<Clock size={20} />} 
          title="Order History" 
          onClick={onNavigateToOrderHistory}
        />
        
        <div className="h-4"></div>
        
        <ListItem 
          icon={<LogOut size={20} className="text-red-500" />} 
          title="Log Out"
          onClick={() => {}}
          className="border-red-100 bg-red-50/50"
          rightElement={<ChevronRight size={18} className="text-red-300" />}
        />
      </div>
    </div>
  );
};