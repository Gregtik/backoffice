import { StatCard } from './StatCard';
import { Ticket, Calendar, Users, TrendingUp } from 'lucide-react';

const salesData = [
  { month: 'Jan', value: 1200 },
  { month: 'Feb', value: 1900 },
  { month: 'Mar', value: 1600 },
  { month: 'Apr', value: 2400 },
  { month: 'May', value: 2100 },
  { month: 'Jun', value: 2800 },
];

const eventsData = [
  { name: 'Concert A', tickets: 450 },
  { name: 'Concert B', tickets: 320 },
  { name: 'Theater', tickets: 180 },
  { name: 'Festival', tickets: 520 },
  { name: 'Show', tickets: 290 },
];

export function Dashboard() {
  const maxSales = Math.max(...salesData.map(d => d.value));
  const maxTickets = Math.max(...eventsData.map(d => d.tickets));

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-gray-900 mb-2">Dashboard</h2>
        <p className="text-gray-500">Overview of your activity</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Tickets Sold"
          value="8,542"
          icon={Ticket}
          trend={{ value: '12.5%', isPositive: true }}
        />
        <StatCard
          title="Active Events"
          value="24"
          icon={Calendar}
          trend={{ value: '8.2%', isPositive: true }}
        />
        <StatCard
          title="Participants"
          value="6,234"
          icon={Users}
          trend={{ value: '3.1%', isPositive: false }}
        />
        <StatCard
          title="Revenue"
          value="$84,250"
          icon={TrendingUp}
          trend={{ value: '18.7%', isPositive: true }}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <h3 className="text-gray-900 mb-6">Monthly Sales</h3>
          <div className="space-y-4">
            {salesData.map((item) => (
              <div key={item.month}>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">{item.month}</span>
                  <span className="text-gray-900">{item.value}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-gray-900 h-2 rounded-full transition-all"
                    style={{ width: `${(item.value / maxSales) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <h3 className="text-gray-900 mb-6">Tickets by Event</h3>
          <div className="space-y-4">
            {eventsData.map((item) => (
              <div key={item.name}>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">{item.name}</span>
                  <span className="text-gray-900">{item.tickets}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-gray-900 h-2 rounded-full transition-all"
                    style={{ width: `${(item.tickets / maxTickets) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
