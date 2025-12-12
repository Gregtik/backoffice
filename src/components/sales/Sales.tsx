import { Search, Download, Filter, Eye, ChevronRight, CreditCard, Package, User } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

interface SalesListProps {
  onSelectSale: (saleId: string) => void;
}

interface Sale {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  eventName: string;
  representationDate: string;
  totalAmount: number;
  status: 'completed' | 'pending' | 'cancelled' | 'refunded';
  paymentMethod: 'card' | 'transfer' | 'cash';
  createdAt: string;
  itemsCount: number;
  ticketsCount: number;
}

export function Sales({ onSelectSale }: SalesListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Mock sales data
  const sales: Sale[] = [
    {
      id: '1',
      orderNumber: 'CMD-2024-0001',
      customerName: 'Marie Dubois',
      customerEmail: 'marie.dubois@email.com',
      eventName: 'Festival Jazz d\'été 2025',
      representationDate: '2025-07-15',
      totalAmount: 189.50,
      status: 'completed',
      paymentMethod: 'card',
      createdAt: '2024-12-01T14:30:00',
      itemsCount: 5,
      ticketsCount: 2,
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
      paymentMethod: 'card',
      createdAt: '2024-12-02T09:15:00',
      itemsCount: 6,
      ticketsCount: 4,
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
      paymentMethod: 'transfer',
      createdAt: '2024-12-03T16:45:00',
      itemsCount: 3,
      ticketsCount: 2,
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
      paymentMethod: 'card',
      createdAt: '2024-12-04T11:20:00',
      itemsCount: 8,
      ticketsCount: 4,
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
      paymentMethod: 'card',
      createdAt: '2024-12-05T10:00:00',
      itemsCount: 2,
      ticketsCount: 1,
    },
  ];

  const getStatusBadge = (status: Sale['status']) => {
    const variants = {
      completed: { variant: 'default' as const, label: 'Complété', className: 'bg-green-100 text-green-700 hover:bg-green-100' },
      pending: { variant: 'secondary' as const, label: 'En attente', className: 'bg-orange-100 text-orange-700 hover:bg-orange-100' },
      cancelled: { variant: 'secondary' as const, label: 'Annulé', className: 'bg-gray-100 text-gray-700 hover:bg-gray-100' },
      refunded: { variant: 'secondary' as const, label: 'Remboursé', className: 'bg-red-100 text-red-700 hover:bg-red-100' },
    };
    return variants[status];
  };

  const getPaymentMethodLabel = (method: Sale['paymentMethod']) => {
    const labels = {
      card: 'Carte bancaire',
      transfer: 'Virement',
      cash: 'Espèces',
    };
    return labels[method];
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

  const filteredSales = sales.filter(sale => {
    const matchesSearch = 
      sale.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sale.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sale.customerEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sale.eventName.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || sale.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  // Calculate stats
  const totalRevenue = sales.filter(s => s.status === 'completed').reduce((sum, s) => sum + s.totalAmount, 0);
  const totalSales = sales.length;
  const completedSales = sales.filter(s => s.status === 'completed').length;
  const pendingSales = sales.filter(s => s.status === 'pending').length;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-gray-900">Ventes</h2>
          <p className="text-gray-600 mt-1">Gérez et suivez toutes vos ventes</p>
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
            <CreditCard className="h-4 w-4" />
            <span>Chiffre d&apos;affaires</span>
          </div>
          <div className="text-gray-900">{totalRevenue.toFixed(2)} €</div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center gap-2 text-gray-600 mb-2">
            <Package className="h-4 w-4" />
            <span>Total ventes</span>
          </div>
          <div className="text-gray-900">{totalSales}</div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center gap-2 text-gray-600 mb-2">
            <Eye className="h-4 w-4" />
            <span>Complétées</span>
          </div>
          <div className="text-gray-900">{completedSales}</div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center gap-2 text-gray-600 mb-2">
            <User className="h-4 w-4" />
            <span>En attente</span>
          </div>
          <div className="text-gray-900">{pendingSales}</div>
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

      {/* Sales Table */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left p-4 text-gray-600">Commande</th>
                <th className="text-left p-4 text-gray-600">Client</th>
                <th className="text-left p-4 text-gray-600">Événement</th>
                <th className="text-left p-4 text-gray-600">Date représentation</th>
                <th className="text-left p-4 text-gray-600">Articles</th>
                <th className="text-left p-4 text-gray-600">Montant</th>
                <th className="text-left p-4 text-gray-600">Statut</th>
                <th className="text-left p-4 text-gray-600">Paiement</th>
                <th className="text-left p-4 text-gray-600">Date</th>
                <th className="text-right p-4 text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredSales.map((sale) => {
                const statusInfo = getStatusBadge(sale.status);
                return (
                  <tr
                    key={sale.id}
                    className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer"
                    onClick={() => onSelectSale(sale.id)}
                  >
                    <td className="p-4">
                      <div className="text-gray-900">{sale.orderNumber}</div>
                    </td>
                    <td className="p-4">
                      <div className="text-gray-900">{sale.customerName}</div>
                      <div className="text-sm text-gray-500">{sale.customerEmail}</div>
                    </td>
                    <td className="p-4">
                      <div className="text-gray-900">{sale.eventName}</div>
                    </td>
                    <td className="p-4">
                      <div className="text-gray-700">{formatRepresentationDate(sale.representationDate)}</div>
                    </td>
                    <td className="p-4">
                      <div className="text-gray-900">{sale.itemsCount} articles</div>
                      <div className="text-sm text-gray-500">{sale.ticketsCount} billets</div>
                    </td>
                    <td className="p-4">
                      <div className="text-gray-900">{sale.totalAmount.toFixed(2)} €</div>
                    </td>
                    <td className="p-4">
                      <Badge className={statusInfo.className}>{statusInfo.label}</Badge>
                    </td>
                    <td className="p-4">
                      <div className="text-gray-700">{getPaymentMethodLabel(sale.paymentMethod)}</div>
                    </td>
                    <td className="p-4">
                      <div className="text-gray-700">{formatDate(sale.createdAt)}</div>
                    </td>
                    <td className="p-4">
                      <div className="flex justify-end">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectSale(sale.id);
                          }}
                        >
                          <ChevronRight className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredSales.length === 0 && (
          <div className="p-12 text-center text-gray-500">
            Aucune vente trouvée
          </div>
        )}
      </div>
    </div>
  );
}
