export default function SummaryCard({ title, value, icon: Icon, color = 'blue' }) {
  const colorMap = {
    blue: 'bg-blue-50 text-blue-600 border-blue-100',
    indigo: 'bg-indigo-50 text-indigo-600 border-indigo-100',
    rose: 'bg-rose-50 text-rose-600 border-rose-100',
    emerald: 'bg-emerald-50 text-emerald-600 border-emerald-100',
  };

  return (
    <div className={`p-6 bg-white rounded-3xl border shadow-sm ${colorMap[color].split(' ')[2]} flex items-center gap-5 transition-all duration-300 hover:shadow-md hover:-translate-y-1`}>
      <div className={`p-4 rounded-2xl ${colorMap[color].split(' ').slice(0, 2).join(' ')}`}>
        <Icon size={28} />
      </div>
      <div>
        <p className="text-sm font-medium text-gray-400 mb-0.5">{title}</p>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
      </div>
    </div>
  );
}
