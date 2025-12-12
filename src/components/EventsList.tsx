import { Calendar, MapPin, Users, MoreVertical } from 'lucide-react';

interface EventsListProps {
  onSelectEvent: (eventId: string) => void;
}

const events = [
  {
    id: 1,
    title: 'Jazz Concert',
    date: '15 Dec 2025',
    time: '20:00',
    location: 'Salle Pleyel, Paris',
    capacity: 500,
    sold: 450,
    status: 'active',
  },
  {
    id: 2,
    title: 'Electro Festival',
    date: '20 Dec 2025',
    time: '18:00',
    location: 'Expo Center',
    capacity: 2000,
    sold: 1820,
    status: 'active',
  },
  {
    id: 3,
    title: 'Magic Show',
    date: '08 Jan 2026',
    time: '19:30',
    location: 'Theater Chatelet',
    capacity: 300,
    sold: 180,
    status: 'active',
  },
  {
    id: 4,
    title: 'Rock Night',
    date: '25 Nov 2025',
    time: '21:00',
    location: 'Zenith Paris',
    capacity: 1500,
    sold: 1500,
    status: 'sold out',
  },
  {
    id: 5,
    title: 'Tech Conference 2026',
    date: '12 Jan 2026',
    time: '09:00',
    location: 'Convention Center',
    capacity: 800,
    sold: 520,
    status: 'active',
  },
];

export function EventsList({ onSelectEvent }: EventsListProps) {
  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-gray-900 mb-2">Events</h2>
          <p className="text-gray-500">Manage events and track sales</p>
        </div>
        <button className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors">
          New Event
        </button>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-gray-500">Event</th>
                <th className="px-6 py-3 text-left text-gray-500">Date and Time</th>
                <th className="px-6 py-3 text-left text-gray-500">Location</th>
                <th className="px-6 py-3 text-left text-gray-500">Tickets</th>
                <th className="px-6 py-3 text-left text-gray-500">Status</th>
                <th className="px-6 py-3 text-left text-gray-500"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {events.map((event) => (
                <tr
                  key={event.id}
                  className="hover:bg-gray-50 transition-colors cursor-pointer"
                  onClick={() => onSelectEvent(event.id.toString())}
                >
                  <td className="px-6 py-4">
                    <div className="text-gray-900">{event.title}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <span>{event.date} - {event.time}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin className="w-4 h-4" />
                      <span>{event.location}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Users className="w-4 h-4" />
                      <span>{event.sold} / {event.capacity}</span>
                    </div>
                    <div className="w-32 bg-gray-200 rounded-full h-1.5 mt-2">
                      <div
                        className="bg-gray-900 h-1.5 rounded-full"
                        style={{ width: `${(event.sold / event.capacity) * 100}%` }}
                      ></div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full ${
                        event.status === 'sold out'
                          ? 'bg-red-100 text-red-700'
                          : 'bg-green-100 text-green-700'
                      }`}
                    >
                      {event.status === 'sold out' ? 'Sold Out' : 'Active'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button
                      className="text-gray-400 hover:text-gray-600"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <MoreVertical className="w-5 h-5" />
                    </button>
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