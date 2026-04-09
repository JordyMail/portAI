import { statsData } from '../../data/navigation';

const StatsCards = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 w-full max-w-3xl">
      {statsData.map((stat, idx) => (
        <div
          key={idx}
          className="bg-gray-50 rounded-xl p-4 text-center border border-gray-100 hover:border-blue-200 hover:shadow-md transition-all animate-in fade-in zoom-in duration-500"
          style={{ animationDelay: `${idx * 100}ms` }}
        >
          <div className={`text-2xl font-bold ${stat.color === 'blue' ? 'text-blue-600' : 'text-gray-800'}`}>
            {stat.value}
          </div>
          <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;