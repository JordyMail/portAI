import { PanelLeft, UserPlus, RotateCcw, ChevronDown } from 'lucide-react';

const Header = ({ onMenuClick, onMinimizeSidebar, isMinimized }) => {
  return (
    <header className="flex justify-between items-center px-4 py-3 bg-white border-b border-gray-100">
      <div className="flex items-center gap-2">
         
        <div className="flex items-center gap-1 cursor-pointer hover:bg-gray-100 p-2 rounded-xl transition-colors">
          <span className="font-semibold text-gray-800">Jordy Kastello Mail</span>
          {/* <ChevronDown size={16} className="text-gray-500" /> */}
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-600">
          <UserPlus size={20} />
        </button>
        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-600">
          <RotateCcw size={20} />
        </button>
      </div>
    </header>
  );
};

export default Header;