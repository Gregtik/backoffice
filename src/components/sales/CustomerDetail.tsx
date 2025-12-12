import { ArrowLeft, User, Mail, Phone, MapPin, Calendar, ShoppingCart, CreditCard, Tag, Plus, Edit } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Separator } from '../ui/separator';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../ui/breadcrumb";

interface CustomerDetailProps {
  customerId: string;
  onBack: () => void;
  onSelectSale: (saleId: string) => void;
}

type TabId = 'overview' | 'orders' | 'stats';

interface Order {
  id: string;
  orderNumber: string;
  eventName: string;
  date: string;
  amount: number;
  status: 'completed' | 'pending' | 'cancelled' | 'refunded';
}

export function CustomerDetail({ customerId, onBack, onSelectSale }: CustomerDetailProps) {
  const [activeTab, setActiveTab] = useState<TabId>('overview');

  // Mock customer data
  const customer = {
    id: customerId,
    firstName: 'Marie',
    lastName: 'Dubois',
    email: 'marie.dubois@email.com',
    phone: '+33 6 12 34 56 78',
    address: '15 rue de la Paix',
    city: 'Paris',
    postalCode: '75001',
    country: 'France',
    createdAt: '2023-06-15T10:00:00',
    status: 'active' as const,
    tags: ['VIP', 'Jazz'],
    totalOrders: 8,
    totalSpent: 1245.50,
    averageOrderValue: 155.69,
    lastOrderDate: '2024-12-01T14:30:00',
  };

  const orders: Order[] = [
    {
      id: '1',
      orderNumber: 'CMD-2024-0001',
      eventName: 'Festival Jazz d\'été 2025',
      date: '2024-12-01T14:30:00',
      amount: 189.50,
      status: 'completed',
    },
    {
      id: '8',
      orderNumber: 'CMD-2024-0035',
      eventName: 'Concert Philharmonique',
      date: '2024-11-15T16:20:00',
      amount: 220.00,
      status: 'completed',
    },
    {
      id: '7',
      orderNumber: 'CMD-2024-0028',
      eventName: 'Théâtre: Le Malade Imaginaire',
      date: '2024-10-22T11:45:00',
      amount: 145.00,
      status: 'completed',
    },
    {
      id: '6',
      orderNumber: 'CMD-2024-0019',
      eventName: 'Jazz Night Premium',
      date: '2024-09-30T19:00:00',
      amount: 180.00,
      status: 'completed',
    },
    {
      id: '5',
      orderNumber: 'CMD-2024-0012',
      eventName: 'Festival Jazz d\'été 2024',
      date: '2024-07-18T14:00:00',
      amount: 165.00,
      status: 'completed',
    },
  ];

  const tabs = [
    { id: 'overview' as const, label: 'Vue d\'ensemble', icon: User },
    { id: 'orders' as const, label: 'Historique des commandes', icon: ShoppingCart },
    { id: 'stats' as const, label: 'Statistiques', icon: CreditCard },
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

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatDateShort = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  return (
    <div>
      {/* Header with breadcrumb */}
      <div className="mb-6">
        <Breadcrumb className="mb-4">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink 
                onClick={onBack}
                className="cursor-pointer hover:text-gray-900"
              >
                Clients
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{customer.firstName} {customer.lastName}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Button
                variant="ghost"
                onClick={onBack}
                className="gap-2 -ml-2"
              >
                <ArrowLeft className="h-4 w-4" />
                Retour
              </Button>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-blue-700 text-xl">
                {customer.firstName[0]}{customer.lastName[0]}
              </div>
              <div>
                <h2 className="text-gray-900">{customer.firstName} {customer.lastName}</h2>
                <p className="text-gray-600 mt-1">
                  Client depuis le {formatDateShort(customer.createdAt)}
                </p>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <Badge
              className={
                customer.status === 'active'
                  ? 'bg-green-100 text-green-700 hover:bg-green-100'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-100'
              }
            >
              {customer.status === 'active' ? 'Actif' : 'Inactif'}
            </Badge>
            <Button variant="outline" className="gap-2">
              <Edit className="h-4 w-4" />
              Modifier
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg border border-gray-200 mb-6">
        <div className="border-b border-gray-200">
          <div className="flex overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-4 border-b-2 transition-colors whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-6">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <User className="h-5 w-5" />
                      Informations personnelles
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-gray-600">Prénom</div>
                        <div className="text-gray-900">{customer.firstName}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Nom</div>
                        <div className="text-gray-900">{customer.lastName}</div>
                      </div>
                    </div>
                    <Separator />
                    <div>
                      <div className="text-sm text-gray-600">Email</div>
                      <div className="flex items-center gap-2 text-gray-900">
                        <Mail className="h-4 w-4" />
                        <a href={`mailto:${customer.email}`} className="hover:text-blue-600">
                          {customer.email}
                        </a>
                      </div>
                    </div>
                    <Separator />
                    <div>
                      <div className="text-sm text-gray-600">Téléphone</div>
                      <div className="flex items-center gap-2 text-gray-900">
                        <Phone className="h-4 w-4" />
                        <a href={`tel:${customer.phone}`} className="hover:text-blue-600">
                          {customer.phone}
                        </a>
                      </div>
                    </div>
                    <Separator />
                    <div>
                      <div className="text-sm text-gray-600 mb-2">Adresse</div>
                      <div className="flex items-start gap-2 text-gray-900">
                        <MapPin className="h-4 w-4 mt-1" />
                        <div>
                          <div>{customer.address}</div>
                          <div>{customer.postalCode} {customer.city}</div>
                          <div>{customer.country}</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <ShoppingCart className="h-5 w-5" />
                      Activité
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <div className="text-sm text-gray-600">Client depuis</div>
                      <div className="flex items-center gap-2 text-gray-900">
                        <Calendar className="h-4 w-4" />
                        {formatDateShort(customer.createdAt)}
                      </div>
                    </div>
                    <Separator />
                    <div>
                      <div className="text-sm text-gray-600">Dernière commande</div>
                      <div className="text-gray-900">{formatDate(customer.lastOrderDate)}</div>
                    </div>
                    <Separator />
                    <div>
                      <div className="text-sm text-gray-600">Nombre de commandes</div>
                      <div className="text-gray-900">{customer.totalOrders}</div>
                    </div>
                    <Separator />
                    <div>
                      <div className="text-sm text-gray-600">Total dépensé</div>
                      <div className="text-gray-900">{customer.totalSpent.toFixed(2)} €</div>
                    </div>
                    <Separator />
                    <div>
                      <div className="text-sm text-gray-600">Panier moyen</div>
                      <div className="text-gray-900">{customer.averageOrderValue.toFixed(2)} €</div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Tag className="h-5 w-5" />
                      Tags
                    </div>
                    <Button variant="outline" size="sm" className="gap-2">
                      <Plus className="h-4 w-4" />
                      Ajouter un tag
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-2 flex-wrap">
                    {customer.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                    {customer.tags.length === 0 && (
                      <p className="text-gray-500 text-sm">Aucun tag associé</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Orders Tab */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-gray-900">Historique des commandes</h3>
                  <p className="text-sm text-gray-600 mt-1">{orders.length} commandes au total</p>
                </div>
              </div>

              <div className="space-y-3">
                {orders.map((order) => {
                  const statusInfo = getStatusBadge(order.status);
                  return (
                    <Card 
                      key={order.id}
                      className="cursor-pointer hover:border-gray-300 transition-colors"
                      onClick={() => onSelectSale(order.id)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <div className="text-gray-900">{order.orderNumber}</div>
                              <Badge className={statusInfo.className}>{statusInfo.label}</Badge>
                            </div>
                            <div className="text-gray-700">{order.eventName}</div>
                            <div className="text-sm text-gray-500 mt-1">{formatDate(order.date)}</div>
                          </div>
                          <div className="text-right">
                            <div className="text-gray-900">{order.amount.toFixed(2)} €</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}

          {/* Stats Tab */}
          {activeTab === 'stats' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Commandes totales</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl text-gray-900">{customer.totalOrders}</div>
                    <p className="text-sm text-gray-600 mt-2">
                      Depuis {formatDateShort(customer.createdAt)}
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Total dépensé</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl text-gray-900">{customer.totalSpent.toFixed(2)} €</div>
                    <p className="text-sm text-gray-600 mt-2">
                      Panier moyen: {customer.averageOrderValue.toFixed(2)} €
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Statut</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Badge
                      className={
                        customer.status === 'active'
                          ? 'bg-green-100 text-green-700 hover:bg-green-100'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-100'
                      }
                    >
                      {customer.status === 'active' ? 'Client Actif' : 'Client Inactif'}
                    </Badge>
                    <p className="text-sm text-gray-600 mt-2">
                      Dernière commande: {formatDateShort(customer.lastOrderDate)}
                    </p>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Répartition des dépenses par type</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-gray-700">Billets</span>
                        <span className="text-gray-900">892.00 € (71.6%)</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: '71.6%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-gray-700">Options</span>
                        <span className="text-gray-900">223.50 € (17.9%)</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-purple-600 h-2 rounded-full" style={{ width: '17.9%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-gray-700">Merchandising</span>
                        <span className="text-gray-900">95.00 € (7.6%)</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-green-600 h-2 rounded-full" style={{ width: '7.6%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-gray-700">Parking</span>
                        <span className="text-gray-900">35.00 € (2.9%)</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-orange-600 h-2 rounded-full" style={{ width: '2.9%' }}></div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
