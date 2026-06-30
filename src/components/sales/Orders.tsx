import { Search, Download, Filter, ChevronRight, ChevronDown, Package, User, Calendar, Ticket, Car, Gift, Shield, Tag } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

interface OrdersListProps {
  onSelectOrder: (orderId: string) => void;
}

interface OrderItem {
  id: string;
  type: 'ticket' | 'parking' | 'merchandise' | 'option';
  name: string;
  totalPrice: number;
}

interface OrderModule {
  id: string;
  name: string;
}

interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  eventName: string;
  representationDate: string;
  totalAmount: number;
  status: 'completed' | 'pending' | 'cancelled' | 'refunded';
  createdAt: string;
  modules: {
    sales: OrderModule;
    payments: OrderModule;
  };
  items: OrderItem[];
}

export function Orders({ onSelectOrder }: OrdersListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());

  const orders: Order[] = [
    {
      id: '1',
      orderNumber: 'CMD-2024-0001',
      customerName: 'Marie Dubois',
      customerEmail: 'marie.dubois@email.com',
      eventName: 'Festival Jazz d\'été 2025',
      representationDate: '2025-07-15',
      totalAmount: 189.50,
      status: 'completed',
      createdAt: '2024-12-01T14:30:00',
      modules: {
        sales:    { id: 'mod-1', name: 'Module Agenda' },
        payments: { id: 'mod-2', name: 'Module Stripe' },
      },
      items: [
        { id: 'item-1a', type: 'ticket', name: 'Billet Catégorie A', totalPrice: 55.00 },
        { id: 'item-1b', type: 'ticket', name: 'Billet Catégorie B', totalPrice: 35.00 },
        { id: 'item-2',  type: 'parking', name: 'Pass Parking Premium', totalPrice: 15.00 },
        { id: 'item-3',  type: 'merchandise', name: 'T-shirt Festival 2025', totalPrice: 25.00 },
        { id: 'item-4a', type: 'option', name: 'Assurance Annulation', totalPrice: 7.50 },
        { id: 'item-4b', type: 'option', name: 'Assurance Annulation', totalPrice: 7.50 },
        { id: 'item-5a', type: 'option', name: 'Pass VIP Lounge', totalPrice: 22.25 },
        { id: 'item-5b', type: 'option', name: 'Pass VIP Lounge', totalPrice: 22.25 },
      ],
    },
    {
      id: '2',
      orderNumber: 'CMD-2024-0002',
      customerName: 'Jean Martin',
      customerEmail: 'j.martin@email.com',
      eventName: 'Théâtre: Le Malade Imaginaire',
      representationDate: '2025-06-20',
      totalAmount: 320.00,
      status: 'completed',
      createdAt: '2024-12-02T09:15:00',
      modules: {
        sales:    { id: 'mod-3', name: 'Module Billetterie Web' },
        payments: { id: 'mod-4', name: 'Module Stripe' },
      },
      items: [
        { id: 'item-1', type: 'ticket', name: 'Billet Orchestre', totalPrice: 60.00 },
        { id: 'item-2', type: 'ticket', name: 'Billet Orchestre', totalPrice: 60.00 },
        { id: 'item-3', type: 'ticket', name: 'Billet Balcon', totalPrice: 40.00 },
        { id: 'item-4', type: 'ticket', name: 'Billet Balcon', totalPrice: 40.00 },
        { id: 'item-5', type: 'option', name: 'Programme officiel', totalPrice: 12.00 },
        { id: 'item-6', type: 'option', name: 'Programme officiel', totalPrice: 12.00 },
      ],
    },
    {
      id: '3',
      orderNumber: 'CMD-2024-0003',
      customerName: 'Sophie Laurent',
      customerEmail: 'sophie.l@email.com',
      eventName: 'Festival Jazz d\'été 2025',
      representationDate: '2025-07-16',
      totalAmount: 145.00,
      status: 'pending',
      createdAt: '2024-12-03T16:45:00',
      modules: {
        sales:    { id: 'mod-5', name: 'Module Guichet' },
        payments: { id: 'mod-6', name: 'Module PayPal' },
      },
      items: [
        { id: 'item-1', type: 'ticket', name: 'Billet Catégorie A', totalPrice: 55.00 },
        { id: 'item-2', type: 'ticket', name: 'Billet Catégorie A', totalPrice: 55.00 },
        { id: 'item-3', type: 'parking', name: 'Pass Parking Standard', totalPrice: 10.00 },
      ],
    },
    {
      id: '4',
      orderNumber: 'CMD-2024-0004',
      customerName: 'Pierre Leroy',
      customerEmail: 'p.leroy@email.com',
      eventName: 'Concert Philharmonique',
      representationDate: '2025-08-10',
      totalAmount: 580.00,
      status: 'completed',
      createdAt: '2024-12-04T11:20:00',
      modules: {
        sales:    { id: 'mod-7', name: 'Module API Partenaires' },
        payments: { id: 'mod-8', name: 'Module Virement' },
      },
      items: [
        { id: 'item-1', type: 'ticket', name: 'Billet Carré Or', totalPrice: 120.00 },
        { id: 'item-2', type: 'ticket', name: 'Billet Carré Or', totalPrice: 120.00 },
        { id: 'item-3', type: 'ticket', name: 'Billet Catégorie A', totalPrice: 85.00 },
        { id: 'item-4', type: 'ticket', name: 'Billet Catégorie A', totalPrice: 85.00 },
        { id: 'item-5', type: 'option', name: 'Pass VIP Lounge', totalPrice: 35.00 },
        { id: 'item-6', type: 'option', name: 'Pass VIP Lounge', totalPrice: 35.00 },
        { id: 'item-7', type: 'parking', name: 'Pass Parking Premium', totalPrice: 20.00 },
        { id: 'item-8', type: 'merchandise', name: 'Livret programme', totalPrice: 25.00 },
      ],
    },
    {
      id: '5',
      orderNumber: 'CMD-2024-0005',
      customerName: 'Amélie Bernard',
      customerEmail: 'amelie.b@email.com',
      eventName: 'Festival Jazz d\'été 2025',
      representationDate: '2025-07-17',
      totalAmount: 95.00,
      status: 'refunded',
      createdAt: '2024-12-05T10:00:00',
      modules: {
        sales:    { id: 'mod-9',  name: 'Module Revendeur' },
        payments: { id: 'mod-10', name: 'Module Stripe' },
      },
      items: [
        { id: 'item-1', type: 'ticket', name: 'Billet Catégorie B', totalPrice: 35.00 },
        { id: 'item-2', type: 'option', name: 'Assurance Annulation', totalPrice: 7.50 },
      ],
    },
    {
      id: '6',
      orderNumber: 'CMD-2024-0006',
      customerName: 'Thomas Petit',
      customerEmail: 'thomas.petit@email.com',
      eventName: 'Concert Rock Live',
      representationDate: '2025-09-05',
      totalAmount: 198.00,
      status: 'completed',
      createdAt: '2024-12-06T13:50:00',
      modules: {
        sales:    { id: 'mod-11', name: 'Module Billetterie Web' },
        payments: { id: 'mod-12', name: 'Module PayPal' },
      },
      items: [
        { id: 'item-1', type: 'ticket', name: 'Billet Fosse', totalPrice: 65.00 },
        { id: 'item-2', type: 'ticket', name: 'Billet Fosse', totalPrice: 65.00 },
        { id: 'item-3', type: 'parking', name: 'Pass Parking Standard', totalPrice: 10.00 },
        { id: 'item-4', type: 'merchandise', name: 'T-shirt Tour 2025', totalPrice: 30.00 },
      ],
    },
  ];

  const getStatusBadge = (status: Order['status']) => {
    const variants = {
      completed: { label: 'Complété', className: 'bg-green-100 text-green-700 hover:bg-green-100' },
      pending: { label: 'En attente', className: 'bg-orange-100 text-orange-700 hover:bg-orange-100' },
      cancelled: { label: 'Annulé', className: 'bg-gray-100 text-gray-700 hover:bg-gray-100' },
      refunded: { label: 'Remboursé', className: 'bg-red-100 text-red-700 hover:bg-red-100' },
    };
    return variants[status];
  };

  const getItemIcon = (type: OrderItem['type']) => {
    switch (type) {
      case 'ticket': return Ticket;
      case 'parking': return Car;
      case 'merchandise': return Gift;
      case 'option': return Shield;
      default: return Tag;
    }
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatRepresentationDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('fr-FR', {
      weekday: 'short',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  const toggleRow = (id: string) => {
    setExpandedRows((prev: Set<string>) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch =
      order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.eventName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalOrders = orders.length;
  const completedOrders = orders.filter(o => o.status === 'completed').length;
  const pendingOrders = orders.filter(o => o.status === 'pending').length;
  const totalRevenue = orders.filter(o => o.status === 'completed').reduce((sum, o) => sum + o.totalAmount, 0);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-gray-900">Commandes</h2>
          <p className="text-gray-600 mt-1">Gérez toutes vos commandes</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" />
            Exporter
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center gap-2 text-gray-600 mb-2">
            <Package className="h-4 w-4" />
            <span>Total commandes</span>
          </div>
          <div className="text-gray-900">{totalOrders}</div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center gap-2 text-gray-600 mb-2">
            <Package className="h-4 w-4" />
            <span>Complétées</span>
          </div>
          <div className="text-gray-900">{completedOrders}</div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center gap-2 text-gray-600 mb-2">
            <Package className="h-4 w-4" />
            <span>En attente</span>
          </div>
          <div className="text-gray-900">{pendingOrders}</div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center gap-2 text-gray-600 mb-2">
            <Package className="h-4 w-4" />
            <span>CA total</span>
          </div>
          <div className="text-gray-900">{totalRevenue.toFixed(2)} €</div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg border border-gray-200 mb-4">
        <div className="p-4 flex gap-4 flex-wrap">
          <div className="flex-1 min-w-[300px]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Rechercher par numéro, client, email, événement..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[200px]">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Statut" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous les statuts</SelectItem>
              <SelectItem value="completed">Complété</SelectItem>
              <SelectItem value="pending">En attente</SelectItem>
              <SelectItem value="cancelled">Annulé</SelectItem>
              <SelectItem value="refunded">Remboursé</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left p-4 text-gray-600">Numéro</th>
                <th className="text-left p-4 text-gray-600">Client</th>
                <th className="text-left p-4 text-gray-600">Événement</th>
                <th className="text-left p-4 text-gray-600">Représentation</th>
                <th className="text-left p-4 text-gray-600">Montant</th>
                <th className="text-left p-4 text-gray-600">Statut</th>
                <th className="text-left p-4 text-gray-600">Date</th>
                <th className="text-right p-4 text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              
              {filteredOrders.map((order) => {
                const statusInfo = getStatusBadge(order.status);
                const isExpanded = expandedRows.has(order.id);
                return (
                  <>
                  
                    <tr
                      key={order.id}
                      className="border-b border-gray-100 hover:bg-gray-50"
                    >
                      <td className="p-4">
                        <div className="text-gray-900">{order.orderNumber}</div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4 text-gray-400" />
                          <div>
                            <div className="text-gray-900">{order.customerName}</div>
                            <div className="text-sm text-gray-500">{order.customerEmail}</div>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="text-gray-900">{order.eventName}</div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2 text-gray-700">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          {formatRepresentationDate(order.representationDate)}
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="text-gray-900">{order.totalAmount.toFixed(2)} €</div>
                      </td>
                      <td className="p-4">
                        <Badge className={statusInfo.className}>{statusInfo.label}</Badge>
                      </td>
                      <td className="p-4">
                        <div className="text-gray-700">{formatDate(order.createdAt)}</div>
                      </td>
                      <td className="p-4">
                        <div className="flex justify-end">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => toggleRow(order.id)}
                          >
                            {isExpanded
                              ? <ChevronDown className="h-4 w-4 text-gray-400" />
                              : <ChevronRight className="h-4 w-4 text-gray-400" />
                            }
                          </Button>
                        </div>
                      </td>
                    </tr>

                    {isExpanded && (
                      
                      <tr key={`${order.id}-expanded`} className="border-b p-4 border-gray-100 bg-gray-50">
                        <td colSpan={8} className="px-4 pb-4 pt-2">
                          <div className="flex justify-end pt-2 pb-1">
                            <Button
                              variant="outline"
                              size="sm"
                              className="gap-1.5"
                              onClick={() => onSelectOrder(order.id)}
                            >
                              Voir le détail
                              <ChevronRight className="h-3.5 w-3.5" />
                            </Button>
                          </div>
                          <div className="flex flex-col gap-1.5 py-4">
                            {order.items.map((item) => {
                              const ItemIcon = getItemIcon(item.type);
                              return (
                                <div key={item.id} className="flex items-center p-4 gap-1.5 rounded-md border border-gray-200 bg-white text-sm">
                                  <ItemIcon className="h-3.5 w-3.5 text-gray-400" />
                                  <span className="text-gray-700">{item.name}</span>
                                  <span className="text-gray-400">·</span>
                                  <span className="text-gray-900">{item.totalPrice.toFixed(2)} €</span>
                                </div>
                              );
                            })}
                          </div>
                        </td>
                      </tr>
                    )}
                  </>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredOrders.length === 0 && (
          <div className="p-12 text-center text-gray-500">
            Aucune commande trouvée
          </div>
        )}
      </div>
    </div>
  );
}
