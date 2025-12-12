import { ArrowLeft, CreditCard, Package, User, FileText, Download, Mail, Phone, MapPin, Calendar, Clock, ShoppingCart, Tag, Ticket, Car, Gift, Shield } from 'lucide-react';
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

interface SaleDetailProps {
  saleId: string;
  onBack: () => void;
  onNavigateToCustomer: (customerId: string) => void;
}

type TabId = 'overview' | 'order' | 'transaction' | 'customer';

interface OrderItem {
  id: string;
  type: 'ticket' | 'parking' | 'merchandise' | 'option';
  name: string;
  description?: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  details?: Record<string, string>;
}

export function SaleDetail({ saleId, onBack, onNavigateToCustomer }: SaleDetailProps) {
  const [activeTab, setActiveTab] = useState<TabId>('overview');

  // Mock sale data
  const sale = {
    id: saleId,
    orderNumber: 'CMD-2024-0001',
    status: 'completed' as const,
    createdAt: '2024-12-01T14:30:00',
    totalAmount: 189.50,
    paymentMethod: 'card' as const,
    event: {
      id: 'evt-1',
      name: 'Festival Jazz d\'été 2025',
    },
    representation: {
      id: 'rep-1',
      date: '2025-07-15',
      time: '20:00',
      venue: 'Théâtre Municipal',
    },
    customer: {
      id: 'cust-1',
      firstName: 'Marie',
      lastName: 'Dubois',
      email: 'marie.dubois@email.com',
      phone: '+33 6 12 34 56 78',
      address: '15 rue de la Paix',
      city: 'Paris',
      postalCode: '75001',
      country: 'France',
    },
    transaction: {
      id: 'txn-1',
      status: 'success',
      paymentMethod: 'card',
      cardBrand: 'Visa',
      cardLast4: '4242',
      amount: 189.50,
      currency: 'EUR',
      processedAt: '2024-12-01T14:30:15',
      transactionId: 'pi_3Q123456789',
      fees: 5.50,
      netAmount: 184.00,
    },
    items: [
      {
        id: 'item-1',
        type: 'ticket' as const,
        name: 'Billet Catégorie A',
        description: 'Orchestre central',
        quantity: 2,
        unitPrice: 45.00,
        totalPrice: 90.00,
        details: {
          'Catégorie': 'A',
          'Zone': 'Orchestre',
          'Rangée': '12',
          'Sièges': '15, 16',
        },
      },
      {
        id: 'item-2',
        type: 'parking' as const,
        name: 'Pass Parking Premium',
        description: 'Place de parking couverte',
        quantity: 1,
        unitPrice: 15.00,
        totalPrice: 15.00,
        details: {
          'Type': 'Premium',
          'Emplacement': 'Niveau -1',
        },
      },
      {
        id: 'item-3',
        type: 'merchandise' as const,
        name: 'T-shirt Festival 2025',
        description: 'Taille M - Couleur Noir',
        quantity: 1,
        unitPrice: 25.00,
        totalPrice: 25.00,
        details: {
          'Taille': 'M',
          'Couleur': 'Noir',
        },
      },
      {
        id: 'item-4',
        type: 'option' as const,
        name: 'Assurance Annulation',
        description: 'Protection remboursement',
        quantity: 2,
        unitPrice: 7.50,
        totalPrice: 15.00,
        details: {
          'Type': 'Annulation',
          'Couverture': 'Remboursement 100%',
        },
      },
      {
        id: 'item-5',
        type: 'option' as const,
        name: 'Pass VIP Lounge',
        description: 'Accès lounge VIP avec boissons',
        quantity: 2,
        unitPrice: 22.25,
        totalPrice: 44.50,
        details: {
          'Avantages': 'Lounge, Boissons, Priority',
        },
      },
    ] as OrderItem[],
  };

  const tabs = [
    { id: 'overview' as const, label: 'Vue d\'ensemble', icon: FileText },
    { id: 'order' as const, label: 'Commande', icon: ShoppingCart },
    { id: 'transaction' as const, label: 'Transaction', icon: CreditCard },
    { id: 'customer' as const, label: 'Client', icon: User },
  ];

  const getStatusBadge = (status: string) => {
    const variants = {
      completed: { label: 'Complété', className: 'bg-green-100 text-green-700 hover:bg-green-100' },
      pending: { label: 'En attente', className: 'bg-orange-100 text-orange-700 hover:bg-orange-100' },
      cancelled: { label: 'Annulé', className: 'bg-gray-100 text-gray-700 hover:bg-gray-100' },
      refunded: { label: 'Remboursé', className: 'bg-red-100 text-red-700 hover:bg-red-100' },
    };
    return variants[status as keyof typeof variants] || variants.completed;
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

  const getItemTypeLabel = (type: OrderItem['type']) => {
    const labels = {
      ticket: 'Billet',
      parking: 'Parking',
      merchandise: 'Merchandising',
      option: 'Option',
    };
    return labels[type];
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
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  const statusInfo = getStatusBadge(sale.status);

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
                Ventes
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{sale.orderNumber}</BreadcrumbPage>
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
            <h2 className="text-gray-900">Vente {sale.orderNumber}</h2>
            <p className="text-gray-600 mt-1">
              Créée le {formatDate(sale.createdAt)}
            </p>
          </div>
          <div className="flex gap-2">
            <Badge className={statusInfo.className}>{statusInfo.label}</Badge>
            <Button variant="outline" className="gap-2">
              <Download className="h-4 w-4" />
              Télécharger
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
                      <Package className="h-5 w-5" />
                      Informations générales
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <div className="text-sm text-gray-600">Numéro de commande</div>
                      <div className="text-gray-900">{sale.orderNumber}</div>
                    </div>
                    <Separator />
                    <div>
                      <div className="text-sm text-gray-600">Événement</div>
                      <div className="text-gray-900">{sale.event.name}</div>
                    </div>
                    <Separator />
                    <div>
                      <div className="text-sm text-gray-600">Représentation</div>
                      <div className="flex items-center gap-2 text-gray-900">
                        <Calendar className="h-4 w-4" />
                        {formatRepresentationDate(sale.representation.date)}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                        <Clock className="h-4 w-4" />
                        {sale.representation.time}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                        <MapPin className="h-4 w-4" />
                        {sale.representation.venue}
                      </div>
                    </div>
                    <Separator />
                    <div>
                      <div className="text-sm text-gray-600">Statut</div>
                      <Badge className={statusInfo.className}>{statusInfo.label}</Badge>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <User className="h-5 w-5" />
                      Client
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <div className="text-sm text-gray-600">Nom</div>
                      <div className="text-gray-900">{sale.customer.firstName} {sale.customer.lastName}</div>
                    </div>
                    <Separator />
                    <div>
                      <div className="text-sm text-gray-600">Email</div>
                      <div className="flex items-center gap-2 text-gray-900">
                        <Mail className="h-4 w-4" />
                        {sale.customer.email}
                      </div>
                    </div>
                    <Separator />
                    <div>
                      <div className="text-sm text-gray-600">Téléphone</div>
                      <div className="flex items-center gap-2 text-gray-900">
                        <Phone className="h-4 w-4" />
                        {sale.customer.phone}
                      </div>
                    </div>
                    <Separator />
                    <div>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => onNavigateToCustomer(sale.customer.id)}
                        className="w-full"
                      >
                        Voir la fiche client
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5" />
                    Résumé financier
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Montant total</span>
                      <span className="text-gray-900">{sale.totalAmount.toFixed(2)} €</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between">
                      <span className="text-gray-600">Frais de transaction</span>
                      <span className="text-gray-900">{sale.transaction.fees.toFixed(2)} €</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between">
                      <span className="text-gray-900">Montant net</span>
                      <span className="text-gray-900">{sale.transaction.netAmount.toFixed(2)} €</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Order Tab */}
          {activeTab === 'order' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ShoppingCart className="h-5 w-5" />
                    Articles de la commande
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {sale.items.map((item, index) => {
                      const ItemIcon = getItemIcon(item.type);
                      return (
                        <div key={item.id}>
                          {index > 0 && <Separator className="mb-4" />}
                          <div className="flex gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gray-100">
                              <ItemIcon className="h-6 w-6 text-gray-600" />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-start justify-between mb-1">
                                <div>
                                  <div className="text-gray-900">{item.name}</div>
                                  {item.description && (
                                    <div className="text-sm text-gray-600">{item.description}</div>
                                  )}
                                  <Badge variant="secondary" className="mt-1 text-xs">
                                    {getItemTypeLabel(item.type)}
                                  </Badge>
                                </div>
                                <div className="text-right">
                                  <div className="text-gray-900">{item.totalPrice.toFixed(2)} €</div>
                                  <div className="text-sm text-gray-600">
                                    {item.quantity} × {item.unitPrice.toFixed(2)} €
                                  </div>
                                </div>
                              </div>
                              {item.details && Object.keys(item.details).length > 0 && (
                                <div className="mt-3 space-y-1">
                                  {Object.entries(item.details).map(([key, value]) => (
                                    <div key={key} className="flex gap-2 text-sm">
                                      <span className="text-gray-600">{key}:</span>
                                      <span className="text-gray-900">{value}</span>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}

                    <Separator />
                    
                    <div className="flex justify-between pt-2">
                      <span className="text-gray-900">Total</span>
                      <span className="text-gray-900">{sale.totalAmount.toFixed(2)} €</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Billets</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl text-gray-900">
                      {sale.items.filter(i => i.type === 'ticket').reduce((sum, i) => sum + i.quantity, 0)}
                    </div>
                    <div className="text-sm text-gray-600 mt-1">
                      {sale.items.filter(i => i.type === 'ticket').reduce((sum, i) => sum + i.totalPrice, 0).toFixed(2)} €
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Options</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl text-gray-900">
                      {sale.items.filter(i => i.type === 'option').reduce((sum, i) => sum + i.quantity, 0)}
                    </div>
                    <div className="text-sm text-gray-600 mt-1">
                      {sale.items.filter(i => i.type === 'option').reduce((sum, i) => sum + i.totalPrice, 0).toFixed(2)} €
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Autres produits</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl text-gray-900">
                      {sale.items.filter(i => i.type === 'parking' || i.type === 'merchandise').reduce((sum, i) => sum + i.quantity, 0)}
                    </div>
                    <div className="text-sm text-gray-600 mt-1">
                      {sale.items.filter(i => i.type === 'parking' || i.type === 'merchandise').reduce((sum, i) => sum + i.totalPrice, 0).toFixed(2)} €
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* Transaction Tab */}
          {activeTab === 'transaction' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5" />
                    Détails de la transaction
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-sm text-gray-600">ID de transaction</div>
                      <div className="text-gray-900 font-mono text-sm">{sale.transaction.transactionId}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Statut</div>
                      <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                        Réussie
                      </Badge>
                    </div>
                  </div>
                  <Separator />
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-sm text-gray-600">Méthode de paiement</div>
                      <div className="text-gray-900">Carte bancaire</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Carte utilisée</div>
                      <div className="text-gray-900">{sale.transaction.cardBrand} •••• {sale.transaction.cardLast4}</div>
                    </div>
                  </div>
                  <Separator />
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-sm text-gray-600">Date de traitement</div>
                      <div className="text-gray-900">{formatDate(sale.transaction.processedAt)}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Devise</div>
                      <div className="text-gray-900">{sale.transaction.currency}</div>
                    </div>
                  </div>
                  <Separator />
                  <div className="space-y-2 pt-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Montant brut</span>
                      <span className="text-gray-900">{sale.transaction.amount.toFixed(2)} €</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Frais de transaction</span>
                      <span className="text-gray-900">- {sale.transaction.fees.toFixed(2)} €</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between">
                      <span className="text-gray-900">Montant net</span>
                      <span className="text-gray-900">{sale.transaction.netAmount.toFixed(2)} €</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Customer Tab */}
          {activeTab === 'customer' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5" />
                    Informations client
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-sm text-gray-600">Prénom</div>
                      <div className="text-gray-900">{sale.customer.firstName}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Nom</div>
                      <div className="text-gray-900">{sale.customer.lastName}</div>
                    </div>
                  </div>
                  <Separator />
                  <div>
                    <div className="text-sm text-gray-600">Email</div>
                    <div className="flex items-center gap-2 text-gray-900">
                      <Mail className="h-4 w-4" />
                      <a href={`mailto:${sale.customer.email}`} className="hover:text-blue-600">
                        {sale.customer.email}
                      </a>
                    </div>
                  </div>
                  <Separator />
                  <div>
                    <div className="text-sm text-gray-600">Téléphone</div>
                    <div className="flex items-center gap-2 text-gray-900">
                      <Phone className="h-4 w-4" />
                      <a href={`tel:${sale.customer.phone}`} className="hover:text-blue-600">
                        {sale.customer.phone}
                      </a>
                    </div>
                  </div>
                  <Separator />
                  <div>
                    <div className="text-sm text-gray-600 mb-2">Adresse</div>
                    <div className="flex items-start gap-2 text-gray-900">
                      <MapPin className="h-4 w-4 mt-1" />
                      <div>
                        <div>{sale.customer.address}</div>
                        <div>{sale.customer.postalCode} {sale.customer.city}</div>
                        <div>{sale.customer.country}</div>
                      </div>
                    </div>
                  </div>
                  <Separator />
                  <Button 
                    variant="default" 
                    onClick={() => onNavigateToCustomer(sale.customer.id)}
                    className="w-full mt-4"
                  >
                    Voir la fiche complète du client
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
