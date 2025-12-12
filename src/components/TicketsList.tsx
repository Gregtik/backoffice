import { Search, Download, Filter } from 'lucide-react';

const tickets = [
  {
    id: 'TKT-001245',
    event: 'Jazz Concert',
    buyer: 'Marie Dupont',
    email: 'marie.dupont@email.com',
    date: '12 Nov 2025',
    price: '$45',
    status: 'validated',
  },
  {
    id: 'TKT-001246',
    event: 'Electro Festival',
    buyer: 'Pierre Martin',
    email: 'pierre.martin@email.com',
    date: '13 Nov 2025',
    price: '$85',
    status: 'validated',
  },
  {
    id: 'TKT-001247',
    event: 'Magic Show',
    buyer: 'Sophie Bernard',
    email: 'sophie.b@email.com',
    date: '13 Nov 2025',
    price: '$35',
    status: 'pending',
  },
  {
    id: 'TKT-001248',
    event: 'Rock Night',
    buyer: 'Lucas Petit',
    email: 'lucas.petit@email.com',
    date: '14 Nov 2025',
    price: '$55',
    status: 'validated',
  },
  {
    id: 'TKT-001249',
    event: 'Tech Conference 2026',
    buyer: 'Emma Moreau',
    email: 'emma.moreau@email.com',
    date: '14 Nov 2025',
    price: '$120',
    status: 'validated',
  },
  {
    id: 'TKT-001250',
    event: 'Jazz Concert',
    buyer: 'Thomas Roux',
    email: 'thomas.roux@email.com',
    date: '15 Nov 2025',
    price: '$45',
    status: 'canceled',
  },
  {
    id: 'TKT-001251',
    event: 'Electro Festival',
    buyer: 'Julie Laurent',
    email: 'julie.laurent@email.com',
    date: '15 Nov 2025',
    price: '$85',
    status: 'validated',
  },
];

export function TicketsList() {
  return (
    <div>
      <div className="mb-8">
        <h2 className="text-gray-900 mb-2">Tickets</h2>
        <p className="text-gray-500">Complete list of sold tickets</p>
      </div>

      <div className="mb-6 flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search ticket, buyer or event..."
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
          <Filter className="w-5 h-5" />
          Filter
        </button>
        <button className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors">
          <Download className="w-5 h-5" />
          Export
        </button>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-gray-500">Ticket ID</th>
                <th className="px-6 py-3 text-left text-gray-500">Event</th>
                <th className="px-6 py-3 text-left text-gray-500">Buyer</th>
                <th className="px-6 py-3 text-left text-gray-500">Email</th>
                <th className="px-6 py-3 text-left text-gray-500">Purchase Date</th>
                <th className="px-6 py-3 text-left text-gray-500">Price</th>
                <th className="px-6 py-3 text-left text-gray-500">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {tickets.map((ticket) => (
                <tr key={ticket.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="text-gray-900">{ticket.id}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-gray-600">{ticket.event}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-gray-900">{ticket.buyer}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-gray-600">{ticket.email}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-gray-600">{ticket.date}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-gray-900">{ticket.price}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full ${
                        ticket.status === 'validated'
                          ? 'bg-green-100 text-green-700'
                          : ticket.status === 'pending'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {ticket.status.charAt(0).toUpperCase() + ticket.status.slice(1)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
