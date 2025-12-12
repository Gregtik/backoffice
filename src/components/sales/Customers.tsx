import { Search, Download, Filter, ChevronRight, User, ShoppingCart, CreditCard, Mail, Phone } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

interface CustomersListProps {
  onSelectCustomer: (customerId: string) => void;
}

interface Customer {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  city: string;
  totalOrders: number;
  totalSpent: number;
  lastOrderDate: string;
  status: 'active' | 'inactive';
  tags: string[];
}

export function Customers({ onSelectCustomer }: CustomersListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Mock customers data
  const customers: Customer[] = [
    {
      id: 'cust-1',
      firstName: 'Marie',
      lastName: 'Dubois',
      email: 'marie.dubois@email.com',
      phone: '+33 6 12 34 56 78',
      city: 'Paris',
      totalOrders: 8,
      totalSpent: 1245.50,
      lastOrderDate: '2024-12-01T14:30:00',
      status: 'active',
      tags: ['VIP', 'Jazz'],
    },
    {
      id: 'cust-2',
      firstName: 'Jean',
      lastName: 'Martin',
      email: 'j.martin@email.com',
      phone: '+33 6 23 45 67 89',
      city: 'Lyon',
      totalOrders: 12,
      totalSpent: 2890.00,
      lastOrderDate: '2024-12-02T09:15:00',
      status: 'active',
      tags: ['VIP', 'Théâtre'],
    },
    {
      id: 'cust-3',
      firstName: 'Sophie',
      lastName: 'Laurent',
      email: 'sophie.l@email.com',
      phone: '+33 6 34 56 78 90',
      city: 'Marseille',
      totalOrders: 3,
      totalSpent: 456.00,
      lastOrderDate: '2024-12-03T16:45:00',
      status: 'active',
      tags: ['Jazz'],
    },
    {
      id: 'cust-4',
      firstName: 'Pierre',
      lastName: 'Leroy',
      email: 'p.leroy@email.com',
      phone: '+33 6 45 67 89 01',
      city: 'Toulouse',
      totalOrders: 15,
      totalSpent: 3542.00,
      lastOrderDate: '2024-12-04T11:20:00',
      status: 'active',
      tags: ['VIP', 'Concert', 'Fidèle'],
    },
    {
      id: 'cust-5',
      firstName: 'Amélie',
      lastName: 'Bernard',
      email: 'amelie.b@email.com',
      phone: '+33 6 56 78 90 12',
      city: 'Bordeaux',
      totalOrders: 2,
      totalSpent: 189.00,
      lastOrderDate: '2024-10-15T10:00:00',
      status: 'inactive',
      tags: [],
    },
    {
      id: 'cust-6',
      firstName: 'Thomas',
      lastName: 'Petit',
      email: 'thomas.petit@email.com',
      phone: '+33 6 67 89 01 23',
      city: 'Nantes',
      totalOrders: 6,
      totalSpent: 892.50,
      lastOrderDate: '2024-11-28T15:30:00',
      status: 'active',
      tags: ['Théâtre'],
    },
  ];

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = 
      customer.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.phone.includes(searchQuery) ||
      customer.city.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || customer.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  // Calculate stats
  const totalCustomers = customers.length;
  const activeCustomers = customers.filter(c => c.status === 'active').length;
  const totalRevenue = customers.reduce((sum, c) => sum + c.totalSpent, 0);
  const averageSpent = totalRevenue / totalCustomers;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-gray-900">Clients</h2>
          <p className="text-gray-600 mt-1">Gérez votre base de clients</p>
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
            <User className="h-4 w-4" />
            <span>Total clients</span>
          </div>
          <div className="text-gray-900">{totalCustomers}</div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center gap-2 text-gray-600 mb-2">
            <User className="h-4 w-4" />
            <span>Clients actifs</span>
          </div>
          <div className="text-gray-900">{activeCustomers}</div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center gap-2 text-gray-600 mb-2">
            <CreditCard className="h-4 w-4" />
            <span>CA total</span>
          </div>
          <div className="text-gray-900">{totalRevenue.toFixed(2)} €</div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center gap-2 text-gray-600 mb-2">
            <ShoppingCart className="h-4 w-4" />
            <span>Panier moyen</span>
          </div>
          <div className="text-gray-900">{averageSpent.toFixed(2)} €</div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg border border-gray-200 mb-4">
        <div className="p-4 flex gap-4 flex-wrap">
          <div className="flex-1 min-w-[300px]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Rechercher par nom, email, téléphone, ville..."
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
              <SelectItem value="active">Actif</SelectItem>
              <SelectItem value="inactive">Inactif</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Customers Table */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left p-4 text-gray-600">Client</th>
                <th className="text-left p-4 text-gray-600">Contact</th>
                <th className="text-left p-4 text-gray-600">Ville</th>
                <th className="text-left p-4 text-gray-600">Commandes</th>
                <th className="text-left p-4 text-gray-600">Dépenses totales</th>
                <th className="text-left p-4 text-gray-600">Dernière commande</th>
                <th className="text-left p-4 text-gray-600">Statut</th>
                <th className="text-left p-4 text-gray-600">Tags</th>
                <th className="text-right p-4 text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCustomers.map((customer) => (
                <tr
                  key={customer.id}
                  className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer"
                  onClick={() => onSelectCustomer(customer.id)}
                >
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                        {customer.firstName[0]}{customer.lastName[0]}
                      </div>
                      <div>
                        <div className="text-gray-900">{customer.firstName} {customer.lastName}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-gray-700">
                        <Mail className="h-4 w-4 text-gray-400" />
                        <span className="text-sm">{customer.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-700">
                        <Phone className="h-4 w-4 text-gray-400" />
                        <span className="text-sm">{customer.phone}</span>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="text-gray-700">{customer.city}</div>
                  </td>
                  <td className="p-4">
                    <div className="text-gray-900">{customer.totalOrders}</div>
                  </td>
                  <td className="p-4">
                    <div className="text-gray-900">{customer.totalSpent.toFixed(2)} €</div>
                  </td>
                  <td className="p-4">
                    <div className="text-gray-700">{formatDate(customer.lastOrderDate)}</div>
                  </td>
                  <td className="p-4">
                    <Badge
                      className={
                        customer.status === 'active'
                          ? 'bg-green-100 text-green-700 hover:bg-green-100'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-100'
                      }
                    >
                      {customer.status === 'active' ? 'Actif' : 'Inactif'}
                    </Badge>
                  </td>
                  <td className="p-4">
                    <div className="flex gap-1 flex-wrap">
                      {customer.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex justify-end">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectCustomer(customer.id);
                        }}
                      >
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredCustomers.length === 0 && (
          <div className="p-12 text-center text-gray-500">
            Aucun client trouvé
          </div>
        )}
      </div>
    </div>
  );
}
