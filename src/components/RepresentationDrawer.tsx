import { X } from 'lucide-react';
import { useEffect } from 'react';

interface Representation {
  id: string;
  date: string;
  time: string;
  venue: string;
  capacity: number;
  sold: number;
  status: 'upcoming' | 'ongoing' | 'completed';
}

interface RepresentationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  representation: Representation | null;
  eventName: string;
}

export function RepresentationDrawer({ isOpen, onClose, representation, eventName }: RepresentationDrawerProps) {
  // Close drawer on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isNewRepresentation = !representation;

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-40"
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className="fixed right-0 top-0 h-full w-[600px] bg-white shadow-2xl z-50 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-gray-900">
              {isNewRepresentation ? 'Nouvelle représentation' : 'Modifier la représentation'}
            </h2>
            <p className="text-gray-600 mt-1">{eventName}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="space-y-6">
            {/* Date & Time Section */}
            <div>
              <h3 className="text-gray-900 mb-4">Date & Horaire</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-2">Date</label>
                  <input
                    type="date"
                    defaultValue={representation?.date}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Heure</label>
                  <input
                    type="time"
                    defaultValue={representation?.time}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
                  />
                </div>
              </div>
            </div>

            {/* Venue Section */}
            <div>
              <h3 className="text-gray-900 mb-4">Lieu</h3>
              <div>
                <label className="block text-gray-700 mb-2">Sélectionner un lieu</label>
                <select
                  defaultValue={representation?.venue}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
                >
                  <option>Théâtre Municipal</option>
                  <option>Salle des Fêtes</option>
                  <option>Centre Culturel</option>
                  <option>Stade Municipal</option>
                </select>
              </div>
            </div>

            {/* Capacity Section */}
            <div>
              <h3 className="text-gray-900 mb-4">Capacité</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-2">Capacité totale</label>
                  <input
                    type="number"
                    defaultValue={representation?.capacity}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Places réservées</label>
                  <input
                    type="number"
                    defaultValue={0}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
                  />
                </div>
              </div>
            </div>

            {/* Sales Settings */}
            <div>
              <h3 className="text-gray-900 mb-4">Paramètres de vente</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 mb-2">Début des ventes</label>
                    <input
                      type="datetime-local"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2">Fin des ventes</label>
                    <input
                      type="datetime-local"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-gray-700">Ventes en ligne activées</span>
                  </label>
                </div>
                
                <div>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-gray-700">Ventes sur place activées</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Status Section */}
            <div>
              <h3 className="text-gray-900 mb-4">Statut</h3>
              <select
                defaultValue={representation?.status || 'upcoming'}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
              >
                <option value="upcoming">À venir</option>
                <option value="ongoing">En cours</option>
                <option value="completed">Terminé</option>
              </select>
            </div>

            {/* Additional Notes */}
            <div>
              <h3 className="text-gray-900 mb-4">Notes additionnelles</h3>
              <textarea
                rows={4}
                placeholder="Informations complémentaires sur cette représentation..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
          >
            Annuler
          </button>
          <button className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800">
            {isNewRepresentation ? 'Créer la représentation' : 'Enregistrer les modifications'}
          </button>
        </div>
      </div>
    </>
  );
}
