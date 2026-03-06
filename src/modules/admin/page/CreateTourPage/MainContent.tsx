 'use client';

import { useState } from 'react';
import BasicInfo from './components/BasicInfo';
import Availability from './components/Availability';
import Notifications from './components/Notifications';
import Questions from './components/Questions';

const navItems = [
  { id: 'basic', label: 'Basic' },
  { id: 'availability', label: 'Availablity' },
  { id: 'notification', label: 'Notifications' },
  { id: 'question', label: 'Questions' },
];

const MainContent = () => {
  const [activeTab, setActiveTab] = useState('basic');

  const renderContent = () => {
    switch (activeTab) {
      case 'basic':
        return <BasicInfo />;
      case 'availability':
        return <Availability />;
      case 'notification':
        return <Notifications />;
      case 'question':
        return <Questions />;
      default:
        return <BasicInfo />;
    }
  };

  return (
    <div className="flex h-full">
      {/* SideBar */}
      <aside className="w-54 border-r border-[#008080]/20">
        <div className="py-6 h-full">
          <div className="p-4 rounded-xl h-full">
            <div className="space-y-1">
              {navItems.map((item, idx) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`flex text-sm cursor-pointer px-2 py-1 items-center gap-4 w-full text-left transition-all duration-150 ${
                      isActive
                        ? ' '
                        : 'hover:bg-white/50'
                    }`}
                  >
                    <span
                      className={`flex items-center justify-center w-8 h-8 text-sm font-medium rounded-full ${
                        isActive
                          ? 'bg-[#007C79] text-white'
                          : 'bg-white shadow text-gray-500'
                      }`}
                    >
                      {idx + 1}
                    </span>

                    <span className={`${isActive ? 'text-[#083737] font-semibold' : 'text-gray-600'}`}>
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </aside>

      {/* Renders Active Component */}
      <div className="flex-1">
        {renderContent()}
      </div>
    </div>
  );
};

export default MainContent;