import { ArrowLeft, Calendar, MapPin, Clock, ChevronDown, Plus, Edit, Trash2, ChevronRight } from 'lucide-react';
import { useState } from 'react';

interface EventDetailProps {
  eventId: string;
  onBack: () => void;
}

interface Representation {
  id: string;
  date: string;
  time: string;
  venue: string;
  capacity: number;
  sold: number;
  status: 'upcoming' | 'ongoing' | 'completed';
}

type ContextType = 'event' | 'representation';

export function EventDetail({ eventId, onBack }: EventDetailProps) {
  const [activeContext, setActiveContext] = useState<ContextType>('event');
  const [selectedRepresentationId, setSelectedRepresentationId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('general');
  const [isContextMenuOpen, setIsContextMenuOpen] = useState(false);

  // Mock data
  const event = {
    id: eventId,
    name: 'Festival Jazz d\'été 2025',
    description: 'Un festival exceptionnel réunissant les meilleurs artistes de jazz internationaux',
    category: 'Concert',
    status: 'active',
  };

  const representations: Representation[] = [
    { id: '1', date: '2025-07-15', time: '20:00', venue: 'Théâtre Municipal', capacity: 500, sold: 342, status: 'upcoming' },
    { id: '2', date: '2025-07-16', time: '20:00', venue: 'Théâtre Municipal', capacity: 500, sold: 289, status: 'upcoming' },
    { id: '3', date: '2025-07-17', time: '18:00', venue: 'Salle des Fêtes', capacity: 300, sold: 156, status: 'upcoming' },
    { id: '4', date: '2025-07-17', time: '21:00', venue: 'Théâtre Municipal', capacity: 500, sold: 421, status: 'upcoming' },
  ];

  // Tabs configuration for event
  const eventTabs = [
    { id: 'general', label: 'Info générales' },
    { id: 'descriptions', label: 'Descriptions' },
    { id: 'links', label: 'Liens' },
    { id: 'representations', label: 'Représentations' },
    { id: 'pricing', label: 'Tarifs' },
    { id: 'requested-info', label: 'Infos demandées' },
    { id: 'tickets', label: 'Billets' },
    { id: 'images', label: 'Images' },
    { id: 'conditions', label: 'Conditions' },
    { id: 'quotas', label: 'Quotas' },
    { id: 'sales', label: 'Vente' },
  ];

  // Tabs configuration for representation
  const representationTabs = [
    { id: 'general', label: 'Info générales' },
    { id: 'descriptions', label: 'Descriptions' },
    { id: 'links', label: 'Liens' },
    { id: 'venue', label: 'Salle' },
    { id: 'pricing', label: 'Tarifs' },
    { id: 'requested-info', label: 'Infos demandées' },
    { id: 'tickets', label: 'Billets' },
    { id: 'images', label: 'Images' },
    { id: 'quotas', label: 'Quotas' },
  ];

  const currentTabs = activeContext === 'event' ? eventTabs : representationTabs;
  const selectedRepresentation = representations.find(r => r.id === selectedRepresentationId);

  const handleContextChange = (context: ContextType, repId?: string) => {
    setActiveContext(context);
    if (context === 'representation' && repId) {
      setSelectedRepresentationId(repId);
    }
    setActiveTab('general');
    setIsContextMenuOpen(false);
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('fr-FR', { 
      weekday: 'short', 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming': return 'bg-blue-100 text-blue-700';
      case 'ongoing': return 'bg-green-100 text-green-700';
      case 'completed': return 'bg-gray-100 text-gray-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'upcoming': return 'À venir';
      case 'ongoing': return 'En cours';
      case 'completed': return 'Terminé';
      default: return status;
    }
  };

  const handleSelectRepresentation = (repId: string) => {
    handleContextChange('representation', repId);
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Retour aux événements
        </button>

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm mb-4">
          <button 
            onClick={onBack}
            className="text-gray-500 hover:text-gray-900 transition-colors"
          >
            Événements
          </button>
          <ChevronRight className="w-4 h-4 text-gray-400" />
          <button
            onClick={() => handleContextChange('event')}
            className={`transition-colors ${
              activeContext === 'event' 
                ? 'text-gray-900' 
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            {event.name}
          </button>
          {activeContext === 'representation' && selectedRepresentation && (
            <>
              <ChevronRight className="w-4 h-4 text-gray-400" />
              <span className="text-gray-900">
                Représentation du {formatDate(selectedRepresentation.date)} à {selectedRepresentation.time}
              </span>
            </>
          )}
        </div>
        
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-gray-900 mb-2">{event.name}</h1>
            <p className="text-gray-600">{event.description}</p>
          </div>
          <button className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800">
            Enregistrer
          </button>
        </div>
      </div>

      {/* Context Selector */}
      <div className="mb-6 bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex items-center gap-3">
          <span className="text-gray-600">Vous modifiez :</span>
          
          <div className="relative">
            <button
              onClick={() => setIsContextMenuOpen(!isContextMenuOpen)}
              className={`flex items-center gap-3 px-4 py-2 rounded-lg border-2 transition-all ${
                activeContext === 'event'
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-purple-500 bg-purple-50'
              }`}
            >
              <div className="flex items-center gap-2">
                {activeContext === 'event' ? (
                  <>
                    <span className={`px-2 py-0.5 rounded text-xs text-white bg-blue-500`}>
                      ÉVÉNEMENT
                    </span>
                    <span className="text-gray-900">{event.name}</span>
                  </>
                ) : (
                  <>
                    <span className={`px-2 py-0.5 rounded text-xs text-white bg-purple-500`}>
                      REPRÉSENTATION
                    </span>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-gray-600" />
                      <span className="text-gray-900">
                        {selectedRepresentation && formatDate(selectedRepresentation.date)}
                      </span>
                      <Clock className="w-4 h-4 text-gray-600" />
                      <span className="text-gray-900">
                        {selectedRepresentation?.time}
                      </span>
                    </div>
                  </>
                )}
              </div>
              <ChevronDown className="w-4 h-4 text-gray-500" />
            </button>

            {/* Context Dropdown */}
            {isContextMenuOpen && (
              <div className="absolute top-full left-0 mt-2 w-[500px] bg-white rounded-lg border border-gray-200 shadow-lg z-10">
                {/* Event option */}
                <button
                  onClick={() => handleContextChange('event')}
                  className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 border-b border-gray-100 ${
                    activeContext === 'event' ? 'bg-blue-50' : ''
                  }`}
                >
                  <span className="px-2 py-0.5 rounded text-xs text-white bg-blue-500">
                    ÉVÉNEMENT
                  </span>
                  <span className="text-gray-900">{event.name}</span>
                  {activeContext === 'event' && (
                    <span className="ml-auto text-blue-600">✓</span>
                  )}
                </button>

                {/* Representations section */}
                <div className="p-2">
                  <div className="px-3 py-2 text-xs text-gray-500 uppercase">
                    Représentations ({representations.length})
                  </div>
                  {representations.map(rep => (
                    <button
                      key={rep.id}
                      onClick={() => handleSelectRepresentation(rep.id)}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded hover:bg-gray-50 ${
                        activeContext === 'representation' && selectedRepresentationId === rep.id
                          ? 'bg-purple-50'
                          : ''
                      }`}
                    >
                      <span className="px-2 py-0.5 rounded text-xs text-white bg-purple-500">
                        REP
                      </span>
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="w-3 h-3 text-gray-500" />
                        <span className="text-gray-900">{formatDate(rep.date)}</span>
                        <Clock className="w-3 h-3 text-gray-500" />
                        <span className="text-gray-900">{rep.time}</span>
                        <MapPin className="w-3 h-3 text-gray-500" />
                        <span className="text-gray-600">{rep.venue}</span>
                      </div>
                      {activeContext === 'representation' && selectedRepresentationId === rep.id && (
                        <span className="ml-auto text-purple-600">✓</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="border-b border-gray-200 mb-6 overflow-x-auto">
        <nav className="flex gap-1 min-w-max">
          {currentTabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-3 px-4 border-b-2 transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? `${activeContext === 'event' ? 'border-blue-500 text-blue-600' : 'border-purple-500 text-purple-600'}`
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div>
        {activeContext === 'event' && activeTab === 'representations' ? (
          <div>
            <div className="flex items-center justify-between mb-4">
              <p className="text-gray-600">{representations.length} représentation(s)</p>
              <button className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800">
                <Plus className="w-4 h-4" />
                Ajouter une représentation
              </button>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-gray-700">Date & Heure</th>
                    <th className="px-6 py-3 text-left text-gray-700">Lieu</th>
                    <th className="px-6 py-3 text-left text-gray-700">Capacité</th>
                    <th className="px-6 py-3 text-left text-gray-700">Vendus</th>
                    <th className="px-6 py-3 text-left text-gray-700">Disponibles</th>
                    <th className="px-6 py-3 text-left text-gray-700">Statut</th>
                    <th className="px-6 py-3 text-left text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {representations.map(rep => (
                    <tr 
                      key={rep.id} 
                      className="hover:bg-gray-50 cursor-pointer"
                      onClick={() => handleSelectRepresentation(rep.id)}
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-gray-400" />
                          <div>
                            <div className="text-gray-900">{formatDate(rep.date)}</div>
                            <div className="text-gray-500 flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {rep.time}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-gray-700">
                          <MapPin className="w-4 h-4 text-gray-400" />
                          {rep.venue}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-900">{rep.capacity}</td>
                      <td className="px-6 py-4 text-gray-900">{rep.sold}</td>
                      <td className="px-6 py-4 text-gray-900">{rep.capacity - rep.sold}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex px-2 py-1 rounded-full text-xs ${getStatusColor(rep.status)}`}>
                          {getStatusLabel(rep.status)}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleSelectRepresentation(rep.id);
                            }}
                            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={(e) => e.stopPropagation()}
                            className="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-gray-900 mb-4">
              {currentTabs.find(t => t.id === activeTab)?.label}
            </h3>
            <p className="text-gray-600">
              Contenu de {activeContext === 'event' ? "l'événement" : "la représentation"} - 
              Onglet "{currentTabs.find(t => t.id === activeTab)?.label}" à implémenter...
            </p>
          </div>
        )}
      </div>
    </div>
  );
}