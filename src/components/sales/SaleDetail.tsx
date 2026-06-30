import { ArrowLeft, CreditCard, Package, User, FileText, Mail, Phone, MapPin, ReceiptText, Tag, Ticket, Car, Gift, Shield, ChevronDown, Info, Printer, RotateCcw, Ban, FileDown, XCircle, RefreshCcw, CheckCircle2, MoreHorizontal, Send, ScanLine, Clock, Eye } from 'lucide-react';
import { useState } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter } from '../ui/sheet';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Separator } from '../ui/separator';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from '../ui/collapsible';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../ui/tabs';
import { Tooltip, TooltipTrigger, TooltipContent } from '../ui/tooltip';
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
  initialTab?: TabId;
}

type TabId = 'overview' | 'order' | 'customer';
type TicketStatus = 'issued' | 'printed' | 'duplicated' | 'composted' | 'cancelled';

interface HistoryEntry {
  id: string;
  date: string;
  entryType: string;
  code: string;
  info: string;
  details?: Record<string, string>;
}

interface TraceStep {
  id: string;
  time: string;
  label: string;
}

interface TransactionEntry {
  id: string;
  type: 'payment' | 'refund' | 'cancellation';
  ref: string;
  date: string;
  amount: number;
  status: 'success' | 'failed' | 'pending';
  paymentMethod?: string;
  cardBrand?: string;
  cardLast4?: string;
  itemIds: string[];
  note?: string;
  requestId?: string;
  libelle?: string;
  requestStatus?: string;
  moduleInstance?: string;
  workspacePayee?: string;
  history?: HistoryEntry[];
  traces?: TraceStep[];
}

interface TicketPlacement {
  zone?: string;
  row?: string;
  seat?: string;
}

interface OrderLineItemData {
  id: string;
  createdAt: string;
  libelle?: string;
  quantity: number;
  operationType: string;
  amountTTC: number;
  discounts: number;
  customFields?: Record<string, string>;
}

interface OrderItem {
  id: string;
  type: 'ticket' | 'parking' | 'merchandise' | 'option';
  status: 'paid' | 'refunded' | 'cancelled' | 'pending';
  ticketStatus?: TicketStatus;
  placement?: TicketPlacement;
  orderLineItem?: OrderLineItemData;
  name: string;
  description?: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  details?: Record<string, string>;
}

export function SaleDetail({ saleId, onBack, onNavigateToCustomer, initialTab = 'overview' }: SaleDetailProps) {
  const [activeTab, setActiveTab] = useState<TabId>(initialTab);
  const [actionsOpen, setActionsOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<OrderItem | null>(null);
  const [openGroupMenu, setOpenGroupMenu] = useState<string | null>(null);
  const [openItemMenu, setOpenItemMenu] = useState<string | null>(null);
  const [openTracesTxId, setOpenTracesTxId] = useState<string | null>(null);
  const [ticketPreviewItem, setTicketPreviewItem] = useState<OrderItem | null>(null);
  const [ticketFormat, setTicketFormat] = useState<string>('pdf');
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [activeItemTabs, setActiveItemTabs] = useState<Record<string, string>>({});

  // Mock sale data
  const sale = {
    id: saleId,
    orderNumber: 'CMD-2024-0001',
    status: 'completed' as const,
    createdAt: '2024-12-01T14:30:00',
    totalAmount: 189.50,
    paymentMethod: 'card' as const,
    modules:{
      sales: {
        id: 'MDF-123',
        name: 'Module Agenda',
      },
      payments:{
       id: 'MDF-456',
       name: 'Module Stripe',
      }
    },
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
      netAmount: 184.00,
      costs: [
        {
          id: 'cost-1',
          label: 'Frais de paiement Stripe',
          amount: 2.95,
          rule: { name: 'Stripe Standard Europe', description: '1,4 % + 0,25 € par transaction carte européenne' },
        },
        {
          id: 'cost-2',
          label: 'Commission StockTicket',
          amount: 1.89,
          rule: { name: 'Tarif Pro Billetterie', description: '1,0 % du montant brut par commande' },
        },
        {
          id: 'cost-3',
          label: 'Frais de service billetterie',
          amount: 0.66,
          rule: { name: 'Forfait Billetterie Web', description: '0,35 € par billet émis' },
        },
      ],
    },
    items: [
      {
        id: 'item-1a',
        ticketId: 'TCK-123456',
        type: 'ticket' as const,
        status: 'paid' as const,
        ticketStatus: 'composted' as TicketStatus,
        name: 'Billet Catégorie A',
        quantity: 1,
        unitPrice: 55.00,
        totalPrice: 55.00,
        placement: { zone: 'Orchestre central', row: '12', seat: '15' },
        details: { 'Catégorie': 'A' },
        orderLineItem: {
          id: 'OLI-8MP',
          createdAt: '2026-06-02T06:46:58Z',
          libelle: 'Orchestre central / Catégorie A / R.12 / S.15',
          quantity: 1,
          operationType: 'Vente',
          amountTTC: 55.00,
          discounts: 0,
          customFields: {},
        },
      },
      {
        id: 'item-1b',
        ticketId: 'TCK-123457',
        type: 'ticket' as const,
        status: 'paid' as const,
        ticketStatus: 'printed' as TicketStatus,
        name: 'Billet Catégorie B',
        quantity: 1,
        unitPrice: 35.00,
        totalPrice: 35.00,
        placement: { zone: 'Balcon', row: '3', seat: '8' },
        details: { 'Catégorie': 'B' },
        orderLineItem: {
          id: 'OLI-9QR',
          createdAt: '2026-06-02T06:46:58Z',
          libelle: 'Balcon / Catégorie B / R.3 / S.8',
          quantity: 1,
          operationType: 'Vente',
          amountTTC: 35.00,
          discounts: 0,
          customFields: {},
        },
      },
      {
        id: 'item-2',
        type: 'parking' as const,
        status: 'paid' as const,
        name: 'Pass Parking Premium',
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
        status: 'paid' as const,
        name: 'T-shirt Festival 2025',
        quantity: 1,
        unitPrice: 25.00,
        totalPrice: 25.00,
        details: {
          'Taille': 'M',
          'Couleur': 'Noir',
        },
      },
      {
        id: 'item-4a',
        type: 'option' as const,
        status: 'paid' as const,
        name: 'Assurance Annulation',
        quantity: 1,
        unitPrice: 7.50,
        totalPrice: 7.50,
        details: {
          'Couverture': 'Remboursement 100%',
        },
      },
      {
        id: 'item-4b',
        type: 'option' as const,
        status: 'refunded' as const,
        name: 'Assurance Annulation',
        quantity: 1,
        unitPrice: 7.50,
        totalPrice: 7.50,
        details: {
          'Couverture': 'Remboursement 100%',
        },
      },
      {
        id: 'item-5a',
        type: 'option' as const,
        status: 'paid' as const,
        name: 'Pass VIP Lounge',
        quantity: 1,
        unitPrice: 22.25,
        totalPrice: 22.25,
        details: {
          'Avantages': 'Lounge, Boissons, Priority',
        },
      },
      {
        id: 'item-5b',
        type: 'option' as const,
        status: 'cancelled' as const,
        name: 'Pass VIP Lounge',
        quantity: 1,
        unitPrice: 22.25,
        totalPrice: 22.25,
        details: {
          'Avantages': 'Lounge, Boissons, Priority',
        },
      },
    ] as OrderItem[],
    transactionHistory: [
      {
        id: 'txh-1',
        type: 'payment' as const,
        ref: 'pi_3Q123456789',
        date: '2024-12-01T14:30:15',
        amount: 30.00,
        status: 'success' as const,
        paymentMethod: 'card',
        cardBrand: 'Visa',
        cardLast4: '4242',
        itemIds: ['item-1a', 'item-1b', 'item-2', 'item-3', 'item-4a', 'item-4b', 'item-5a', 'item-5b'],
        requestId: 'TRQ-25K',
        libelle: 'Paiement du panier BSK-3EB',
        requestStatus: 'Différée',
        moduleInstance: 'STOCKTICKET - Module de paiement différé (STOCKTICKET)',
        workspacePayee: 'STOCKTICKET',
        history: [
          {
            id: 'hist-1',
            date: '2024-11-29T14:31:00',
            entryType: 'Information',
            code: 'change',
            info: 'Changement d\'état',
            details: { PreviousStatus: 'Pending', NewStatus: 'Deferred' },
          },
        ],
        traces: [
          { id: 'trace-1', time: '14:28:43', label: 'Redirection URL' },
          { id: 'trace-2', time: '14:29:01', label: 'Demande de paiement' },
          { id: 'trace-3', time: '14:29:15', label: 'Paiement accepté' },
          { id: 'trace-4', time: '14:29:16', label: 'Confirmation commande' },
        ],
      },
      {
        id: 'txh-2',
        type: 'refund' as const,
        ref: 're_3Q987654321',
        date: '2024-12-15T09:15:00',
        amount: -7.50,
        status: 'success' as const,
        itemIds: ['item-4b'],
        note: 'Remboursement assurance dupliquée',
        requestId: 'TRQ-26A',
        libelle: 'Remboursement assurance BSK-3EB',
        requestStatus: 'Validée',
        moduleInstance: 'STOCKTICKET - Module de remboursement (STOCKTICKET)',
        workspacePayee: 'STOCKTICKET',
      },
      {
        id: 'txh-3',
        type: 'cancellation' as const,
        ref: 'void_3Q456789012',
        date: '2024-12-15T09:16:00',
        amount: 0,
        status: 'success' as const,
        itemIds: ['item-5b'],
        note: 'Annulation option à la demande client',
        requestId: 'TRQ-27B',
        libelle: 'Annulation Pass VIP Lounge',
        requestStatus: 'Validée',
        moduleInstance: 'STOCKTICKET - Module d\'annulation (STOCKTICKET)',
        workspacePayee: 'STOCKTICKET',
      },
    ] as TransactionEntry[],
  };

  const tabs = [
    { id: 'overview' as const, label: 'Vue d\'ensemble', icon: FileText },
    { id: 'order' as const, label: 'Détail', icon: ReceiptText },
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

  const getItemStatusBadge = (status: OrderItem['status']) => {
    const variants = {
      paid:      { label: 'Payé',       className: 'border-green-200 bg-green-50 text-green-700' },
      pending:   { label: 'En attente', className: 'border-orange-200 bg-orange-50 text-orange-700' },
      cancelled: { label: 'Annulé',     className: 'border-red-200 bg-red-50 text-red-700' },
      refunded:  { label: 'Remboursé',  className: 'border-gray-200 bg-gray-100 text-gray-600' },
    };
    return variants[status];
  };

  const getTicketStatusBadge = (status: TicketStatus) => {
    const variants: Record<TicketStatus, { label: string; className: string; icon: React.ElementType }> = {
      issued:     { label: 'Émis',      className: 'border-blue-200 bg-blue-50 text-blue-700',     icon: Ticket },
      printed:    { label: 'Imprimé',   className: 'border-indigo-200 bg-indigo-50 text-indigo-700', icon: Printer },
      duplicated: { label: 'Dupliqué',  className: 'border-amber-200 bg-amber-50 text-amber-700',  icon: RotateCcw },
      composted:  { label: 'Composté',  className: 'border-emerald-200 bg-emerald-50 text-emerald-700', icon: ScanLine },
      cancelled:  { label: 'Annulé',    className: 'border-gray-200 bg-gray-100 text-gray-500',    icon: XCircle },
    };
    return variants[status];
  };

  const getAvailableActions = (item: OrderItem) => {
    const actions: { key: string; label: string; icon: React.ElementType; className: string; separator?: boolean }[] = [];
    if (item.type === 'ticket' && item.status === 'paid') {
      actions.push({ key: 'sendEmail', label: 'Renvoyer par email', icon: Send, className: 'text-blue-600 border-blue-200 hover:bg-blue-50' });
      actions.push({ key: 'print', label: 'Imprimer sur place', icon: Printer, className: 'text-gray-700 border-gray-200 hover:bg-gray-50' });
    }
    if (item.status === 'pending') {
      actions.push({ key: 'complete', label: 'Compléter le paiement', icon: CheckCircle2, className: 'text-blue-600 border-blue-200 hover:bg-blue-50' });
    }
    if (item.status === 'paid' || item.status === 'pending') {
      actions.push({ key: 'cancel', label: 'Annuler', icon: XCircle, className: 'text-red-600 border-red-200 hover:bg-red-50', separator: true });
    }
    if (item.status === 'paid') {
      actions.push({ key: 'refund', label: 'Rembourser', icon: RefreshCcw, className: 'text-gray-600 border-gray-200 hover:bg-gray-50' });
    }
    return actions;
  };

  const getGroupBulkActions = (items: OrderItem[]) => ({
    canComplete: items.some(i => i.status === 'pending'),
    canCancel:   items.some(i => i.status === 'paid' || i.status === 'pending'),
    canRefund:   items.some(i => i.status === 'paid'),
  });

  const getGroupStatusSummary = (items: OrderItem[]) => {
    const counts = items.reduce((acc, item) => {
      acc[item.status] = (acc[item.status] || 0) + 1;
      return acc;
    }, {} as Partial<Record<OrderItem['status'], number>>);
    return counts;
  };

  const getItemColors = (type: OrderItem['type']) => {
    switch (type) {
      case 'ticket':     return { bg: 'bg-blue-50',   icon: 'text-blue-600',   badge: 'border-blue-200 bg-blue-50 text-blue-700' };
      case 'parking':    return { bg: 'bg-orange-50',  icon: 'text-orange-600', badge: 'border-orange-200 bg-orange-50 text-orange-700' };
      case 'merchandise':return { bg: 'bg-purple-50',  icon: 'text-purple-600', badge: 'border-purple-200 bg-purple-50 text-purple-700' };
      case 'option':     return { bg: 'bg-green-50',   icon: 'text-green-600',  badge: 'border-green-200 bg-green-50 text-green-700' };
      default:           return { bg: 'bg-gray-100',   icon: 'text-gray-600',   badge: 'border-gray-200 bg-gray-50 text-gray-700' };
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
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  const statusInfo = getStatusBadge(sale.status);

  return (
    <>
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
          <div className="flex items-center gap-2">
            <Badge className={statusInfo.className}>{statusInfo.label}</Badge>
            <div className="relative">
              <Button variant="outline" className="gap-2" onClick={() => setActionsOpen(prev => !prev)}>
                Actions
                <ChevronDown className="h-4 w-4" />
              </Button>
              {actionsOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setActionsOpen(false)} />
                  <div className="absolute right-0 top-full mt-1 z-50 bg-white border border-gray-200 rounded-md shadow-md p-1" style={{ width: '300px' }}>
                    <div className="px-2 py-1.5 text-xs text-gray-500">Documents</div>
                    <button onClick={() => setActionsOpen(false)} className="flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-sm hover:bg-gray-100 text-left">
                      <FileDown className="h-4 w-4 text-gray-500" />
                      Télécharger le rapport
                    </button>
                  
                    <div className="bg-gray-200 -mx-1 my-1 h-px" />
                    <div className="px-2 py-1.5 text-xs text-gray-500">Actions sur la commande</div>
                    <button onClick={() => setActionsOpen(false)} className="flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-sm hover:bg-orange-50 text-orange-600 text-left">
                      <RotateCcw className="h-4 w-4" />
                      Rembourser
                    </button>
                    <button onClick={() => setActionsOpen(false)} className="flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-sm hover:bg-red-50 text-red-600 text-left">
                      <Ban className="h-4 w-4" />
                      Annuler la commande
                    </button>
                  </div>
                </>
              )}
            </div>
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
                      <div className="text-sm text-gray-600">Module de vente</div>
                      <div className="text-gray-900">{sale.modules.sales.name} ({sale.modules.sales.id})</div>
                    </div>
                    <Separator />
                     <div>
                      <div className="text-sm text-gray-600">Module de paiement</div>
                      <div className="text-gray-900">{sale.modules.payments.name} ({sale.modules.payments.id})</div>
                    </div>
                    {/* <div>
                      <div className="text-sm text-gray-600">Événement</div>
                      <div className="text-gray-900">{sale.event.name}</div>
                    </div> */}
                    {/* <div>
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
                    </div> */}
                    <Separator />
                    {/* <div>
                      <div className="text-sm text-gray-600">Statut</div>
                      <Badge className={statusInfo.className}>{statusInfo.label}</Badge>
                    </div> */}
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
                  <div className="space-y-4">
                    {/* Ce que paie le client */}
                    <div>
                      <div className="mb-2 text-xs font-medium uppercase tracking-wide text-gray-400">Payé par le client</div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Montant réglé</span>
                        <span className="text-gray-900">{sale.transaction.amount.toFixed(2)} €</span>
                      </div>
                    </div>

                    <Separator />

                    {/* Ce que coûte la commande */}
                    <div>
                      <div className="mb-2 text-xs font-medium uppercase tracking-wide text-gray-400">Frais de la commande</div>
                      <div className="space-y-2">
                        {sale.transaction.costs.map((cost) => (
                          <div key={cost.id} className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5 text-gray-600">
                              <span>{cost.label}</span>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <button className="text-gray-400 hover:text-gray-600">
                                    <Info className="h-3.5 w-3.5" />
                                  </button>
                                </TooltipTrigger>
                                <TooltipContent className="max-w-[220px] space-y-1 text-left">
                                  <div className="font-medium">{cost.rule.name}</div>
                                  <div className="text-xs opacity-80">{cost.rule.description}</div>
                                </TooltipContent>
                              </Tooltip>
                            </div>
                            <span className="text-red-600">− {cost.amount.toFixed(2)} €</span>
                          </div>
                        ))}
                        <div className="flex justify-between border-t border-dashed border-gray-200 pt-2 text-sm text-gray-500">
                          <span>Total des frais</span>
                          <span>− {sale.transaction.costs.reduce((s, c) => s + c.amount, 0).toFixed(2)} €</span>
                        </div>
                      </div>
                    </div>

                    <Separator />

                    {/* Recette nette */}
                    <div className="flex items-center justify-between rounded-lg bg-green-50 px-3 py-2">
                      <div>
                        <div className="text-xs font-medium uppercase tracking-wide text-green-700">Ma recette nette</div>
                      </div>
                      <span className="text-green-700">{sale.transaction.netAmount.toFixed(2)} €</span>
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
                    <ReceiptText className="h-5 w-5" />
                    Articles de la commande
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {(['ticket', 'option', 'parking', 'merchandise'] as OrderItem['type'][])
                      .map(type => {
                        const groupItems = sale.items.filter(i => i.type === type);
                        if (groupItems.length === 0) return null;
                        const colors = getItemColors(type);
                        const GroupIcon = getItemIcon(type);
                        const bulk = getGroupBulkActions(groupItems);
                        const statusSummary = getGroupStatusSummary(groupItems);
                        return (
                          <div key={type}>
                            {/* Group header */}
                            <div className="flex items-center justify-between mb-2 px-1">
                              <div className="flex items-center gap-2 flex-wrap">
                                <GroupIcon className={`h-3.5 w-3.5 ${colors.icon}`} />
                                <span className={`text-xs font-semibold uppercase tracking-wide ${colors.icon}`}>
                                  {getItemTypeLabel(type)}
                                </span>
                                {(Object.entries(statusSummary) as [OrderItem['status'], number][]).map(([status, count]) => {
                                  const s = getItemStatusBadge(status);
                                  return (
                                    <Badge key={status} variant="outline" className={`text-xs ${s.className}`}>
                                      {count > 1 ? `${count} ` : ''}{s.label}
                                    </Badge>
                                  );
                                })}
                              </div>
                              {(bulk.canComplete || bulk.canRefund || bulk.canCancel) && (
                                <div className="relative">
                                  <Button size="sm" variant="ghost" className="h-10 w-10 p-0 text-gray-400 hover:text-gray-700" onClick={() => setOpenGroupMenu(openGroupMenu === type ? null : type)}>
                                    <MoreHorizontal className="h-4 w-4" />
                                  </Button>
                                  {openGroupMenu === type && (
                                    <>
                                      <div className="fixed inset-0 z-40" onClick={() => setOpenGroupMenu(null)} />
                                      <div className="absolute right-0 top-full mt-1 z-50 bg-white border border-gray-200 rounded-md shadow-md p-1" style={{ width: '170px' }}>
                                        {bulk.canComplete && (
                                          <button onClick={() => setOpenGroupMenu(null)} className="flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-sm text-blue-600 hover:bg-blue-50 text-left">
                                            <CheckCircle2 className="h-4 w-4" />Tout compléter
                                          </button>
                                        )}
                                        {bulk.canRefund && (
                                          <button onClick={() => setOpenGroupMenu(null)} className="flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-sm text-gray-700 hover:bg-gray-100 text-left">
                                            <RefreshCcw className="h-4 w-4" />Tout rembourser
                                          </button>
                                        )}
                                        {(bulk.canComplete || bulk.canRefund) && bulk.canCancel && <div className="bg-gray-200 -mx-1 my-1 h-px" />}
                                        {bulk.canCancel && (
                                          <button onClick={() => setOpenGroupMenu(null)} className="flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-sm text-red-600 hover:bg-red-50 text-left">
                                            <XCircle className="h-4 w-4" />Tout annuler
                                          </button>
                                        )}
                                      </div>
                                    </>
                                  )}
                                </div>
                              )}
                            </div>

                            {/* Item rows */}
                            <div className="space-y-1">
                              {groupItems.map((item) => {
                                const ItemIcon = getItemIcon(item.type);
                                const statusBadge = getItemStatusBadge(item.status);
                                const itemTxs = sale.transactionHistory.filter(tx => tx.itemIds.includes(item.id));
                                return (
                                  <Collapsible key={item.id}>
                                    <div className="rounded-lg border border-gray-200 bg-gray-50">
                                      <div className="flex items-center gap-2 px-4 py-3 group">
                                        <CollapsibleTrigger asChild>
                                        <div className="flex items-center gap-3 min-w-0 flex-1 cursor-pointer select-none">
                                          <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md ${colors.bg}`}>
                                            <ItemIcon className={`h-4 w-4 ${colors.icon}`} />
                                          </div>
                                          <div className="min-w-0 flex items-center gap-2 flex-wrap">
                                            {item.type === 'ticket' ? (
                                              <>
                                                <div className="flex flex-col min-w-0">
                                                  <span className="text-gray-900 text-sm leading-tight">{sale.event.name}</span>
                                                  <span className="text-xs text-gray-400 leading-tight">
                                                    {new Date(sale.representation.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })} · {sale.representation.time}
                                                  </span>
                                                </div>
                                                <Badge variant="outline" className={`text-xs ${statusBadge.className}`}>{statusBadge.label}</Badge>
                                                {item.ticketStatus && (() => {
                                                  const ts = getTicketStatusBadge(item.ticketStatus);
                                                  const TsIcon = ts.icon;
                                                  return (
                                                    <Badge variant="outline" className={`text-xs gap-1 ${ts.className}`}>
                                                      <TsIcon className="h-2.5 w-2.5" />{ts.label}
                                                    </Badge>
                                                  );
                                                })()}
                                                <span className="text-xs text-gray-400 leading-tight">Billet {item.ticketId}</span>
                                              </>
                                            ) : (
                                              <>
                                                <span className="text-gray-900">{item.name}</span>
                                                {item.placement && (
                                                  <span className="text-xs text-gray-400 font-mono">
                                                    {[item.placement.row && `R.${item.placement.row}`, item.placement.seat && `S.${item.placement.seat}`].filter(Boolean).join(' · ')}
                                                  </span>
                                                )}
                                                <Badge variant="outline" className={`text-xs ${statusBadge.className}`}>{statusBadge.label}</Badge>
                                                {item.ticketStatus && (() => {
                                                  const ts = getTicketStatusBadge(item.ticketStatus);
                                                  const TsIcon = ts.icon;
                                                  return (
                                                    <Badge variant="outline" className={`text-xs gap-1 ${ts.className}`}>
                                                      <TsIcon className="h-2.5 w-2.5" />{ts.label}
                                                    </Badge>
                                                  );
                                                })()}
                                              </>
                                            )}
                                          </div>
                                        </div>
                                        </CollapsibleTrigger>
                                        {/* Ticket preview button — outside trigger so les events ne sont pas interceptés */}
                                        {item.type === 'ticket' && (
                                          <Button
                                            size="sm"
                                            variant="ghost"
                                            className="h-7 w-7 p-0 text-gray-400 hover:text-blue-600"
                                            onClick={() => setTicketPreviewItem(item)}
                                          >
                                            <Eye className="h-4 w-4" />
                                          </Button>
                                        )}
                                        {/* Per-item actions dropdown */}
                                        {(() => {
                                          const itemActions = getAvailableActions(item);
                                          return itemActions.length > 0 ? (
                                            <div className="relative">
                                              <Button size="sm" variant="ghost" className="h-7 w-7 p-0 text-gray-400 hover:text-gray-700" onClick={() => setOpenItemMenu(openItemMenu === item.id ? null : item.id)}>
                                                <MoreHorizontal className="h-4 w-4" />
                                              </Button>
                                              {openItemMenu === item.id && (
                                                <>
                                                  <div className="fixed inset-0 z-40" onClick={() => setOpenItemMenu(null)} />
                                                  <div className="absolute right-0 top-full mt-1 z-50 bg-white border border-gray-200 rounded-md shadow-md p-1" style={{ width: '170px' }}>
                                                    {itemActions.map((action, i) => {
                                                      const ActionIcon = action.icon;
                                                      const isDestructive = action.key === 'cancel';
                                                      return (
                                                        <div key={action.key}>
                                                          {i > 0 && isDestructive && <div className="bg-gray-200 -mx-1 my-1 h-px" />}
                                                          <button onClick={() => setOpenItemMenu(null)} className={`flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-sm text-left hover:bg-gray-100 ${isDestructive ? 'text-red-600 hover:bg-red-50' : 'text-gray-700'}`}>
                                                            <ActionIcon className="h-4 w-4" />{action.label}
                                                          </button>
                                                        </div>
                                                      );
                                                    })}
                                                  </div>
                                                </>
                                              )}
                                            </div>
                                          ) : null;
                                        })()}
                                        {/* Right: price + chevron */}
                                        <CollapsibleTrigger asChild>
                                        <div className="flex items-center gap-2 shrink-0 cursor-pointer select-none">
                                          <span className="text-gray-900 text-sm">{item.totalPrice.toFixed(2)} €</span>
                                          <div className="rounded p-0.5 group-hover:bg-gray-200 transition-colors">
                                            <ChevronDown className="h-4 w-4 text-gray-400 transition-transform duration-200 [[data-state=open]_&]:rotate-180" />
                                          </div>
                                        </div>
                                        </CollapsibleTrigger>
                                      </div>
                                      <CollapsibleContent>
                                        <div className="border-t border-gray-200">
                                          {(() => {
                                            const hasTxs = itemTxs.length > 0;
                                            const hasOli = item.type === 'ticket' && !!item.orderLineItem;
                                            const hasDetails = !!(item.details && Object.keys(item.details).length > 0);
                                            type TabDef = { id: string; label: string };
                                            const tabs: TabDef[] = item.type === 'ticket'
                                              ? [
                                                  { id: 'billet', label: 'Billet' },
                                                  ...(hasOli ? [{ id: 'commande', label: 'Commande' }] : []),
                                                  ...(hasTxs ? [{ id: 'transactions', label: `Transactions · ${itemTxs.length}` }] : []),
                                                ]
                                              : [
                                                  ...(hasDetails ? [{ id: 'details', label: 'Détails' }] : []),
                                                  ...(hasTxs ? [{ id: 'transactions', label: `Transactions · ${itemTxs.length}` }] : []),
                                                ];
                                            const defaultTab = tabs[0]?.id ?? 'billet';
                                            return (
                                              <Tabs
                                                value={activeItemTabs[item.id] ?? defaultTab}
                                                onValueChange={(val: string) => setActiveItemTabs(prev => ({ ...prev, [item.id]: val }))}
                                                className="gap-0"
                                              >
                                                {tabs.length > 1 && (
                                                  <div className="bg-gray-50 p-2 border-b border-gray-100">
                                                    <TabsList className="h-7 bg-black/[0.06] p-0.5 rounded-md gap-0">
                                                      {tabs.map(tab => {
                                                        const isActive = (activeItemTabs[item.id] ?? defaultTab) === tab.id;
                                                        return (
                                                         <TabsTrigger
  key={tab.id}
  value={tab.id}
  className={isActive ? 'bg-primary text-white' : ''}
>
  {tab.label}
</TabsTrigger>
                                                        );
                                                      })}
                                                    </TabsList>
                                                  </div>
                                                )}

                                                {/* — Billet — */}
                                                {item.type === 'ticket' && (
                                                  <TabsContent value="billet" className="m-0">
                                                    <div className=" bg-gray-50">
                                                      <div className="bg-white p-3">
                                                        <div className="px-3 py-3 grid grid-cols-2 gap-x-6 gap-y-2.5">
                                                          <div className="col-span-2">
                                                            <p className="text-[10px] font-medium uppercase tracking-wide text-gray-400 mb-0.5">Désignation</p>
                                                            <p className="text-xs text-gray-700">{item.name}</p>
                                                          </div>
                                                          {item.details && Object.entries(item.details).map(([key, value]) => (
                                                            <div key={key}>
                                                              <p className="text-[10px] font-medium uppercase tracking-wide text-gray-400 mb-0.5">{key}</p>
                                                              <p className="text-xs text-gray-700">{value}</p>
                                                            </div>
                                                          ))}
                                                          {item.placement?.zone && (
                                                            <div>
                                                              <p className="text-[10px] font-medium uppercase tracking-wide text-gray-400 mb-0.5">Zone</p>
                                                              <p className="text-xs text-gray-700">{item.placement.zone}</p>
                                                            </div>
                                                          )}
                                                          {item.placement?.row && (
                                                            <div>
                                                              <p className="text-[10px] font-medium uppercase tracking-wide text-gray-400 mb-0.5">Rangée</p>
                                                              <p className="text-xs text-gray-700">{item.placement.row}</p>
                                                            </div>
                                                          )}
                                                          {item.placement?.seat && (
                                                            <div>
                                                              <p className="text-[10px] font-medium uppercase tracking-wide text-gray-400 mb-0.5">Siège</p>
                                                              <p className="text-xs text-gray-700">{item.placement.seat}</p>
                                                            </div>
                                                          )}
                                                        </div>
                                                      </div>
                                                    </div>
                                                  </TabsContent>
                                                )}

                                                {/* — Commande — */}
                                                {item.type === 'ticket' && item.orderLineItem && (() => {
                                                  const oli = item.orderLineItem;
                                                  const hasCustomFields = oli.customFields && Object.keys(oli.customFields).length > 0;
                                                  return (
                                                    <TabsContent value="commande" className="m-0">
                                                      <div className=" bg-gray-50">
                                                        <div className="p-3 bg-white">
                                                          <div className="px-3 py-3 grid grid-cols-2 gap-x-6 gap-y-2.5">
                                                            <div>
                                                              <p className="text-[10px] font-medium uppercase tracking-wide text-gray-400 mb-0.5">Identifiant</p>
                                                              <p className="text-xs font-mono text-gray-700">{oli.id}</p>
                                                            </div>
                                                            <div>
                                                              <p className="text-[10px] font-medium uppercase tracking-wide text-gray-400 mb-0.5">Date de création UTC</p>
                                                              <p className="text-xs text-gray-700">{new Date(oli.createdAt).toLocaleString('fr-FR', { timeZone: 'UTC', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' })}</p>
                                                            </div>
                                                            {oli.libelle && (
                                                              <div className="col-span-2">
                                                                <p className="text-[10px] font-medium uppercase tracking-wide text-gray-400 mb-0.5">Libellé</p>
                                                                <p className="text-xs text-gray-700">{oli.libelle}</p>
                                                              </div>
                                                            )}
                                                            <div>
                                                              <p className="text-[10px] font-medium uppercase tracking-wide text-gray-400 mb-0.5">Quantité</p>
                                                              <p className="text-xs text-gray-700">{oli.quantity}</p>
                                                            </div>
                                                            <div>
                                                              <p className="text-[10px] font-medium uppercase tracking-wide text-gray-400 mb-0.5">Type d'opération</p>
                                                              <p className="text-xs text-gray-700">{oli.operationType}</p>
                                                            </div>
                                                            <div>
                                                              <p className="text-[10px] font-medium uppercase tracking-wide text-gray-400 mb-0.5">Montant TTC</p>
                                                              <p className="text-xs text-gray-700">{oli.amountTTC.toFixed(2).replace('.', ',')} €</p>
                                                            </div>
                                                            <div>
                                                              <p className="text-[10px] font-medium uppercase tracking-wide text-gray-400 mb-0.5">Dont remises</p>
                                                              <p className="text-xs text-gray-700">{oli.discounts.toFixed(2).replace('.', ',')} €</p>
                                                            </div>
                                                            <div className="col-span-2">
                                                              <p className="text-[10px] font-medium uppercase tracking-wide text-gray-400 mb-1">Champs personnalisés</p>
                                                              {hasCustomFields ? (
                                                                <div className="flex flex-wrap gap-1.5">
                                                                  {Object.entries(oli.customFields!).map(([k, v]) => (
                                                                    <span key={k} className="inline-flex items-center gap-1 text-xs bg-gray-50 border border-gray-200 rounded px-2 py-0.5">
                                                                      <span className="text-gray-400">{k}</span>
                                                                      <span className="text-gray-700">{v}</span>
                                                                    </span>
                                                                  ))}
                                                                </div>
                                                              ) : (
                                                                <span className="text-xs text-gray-400 italic">Aucun</span>
                                                              )}
                                                            </div>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </TabsContent>
                                                  );
                                                })()}

                                                {/* — Détails (non-billets) — */}
                                                {item.type !== 'ticket' && item.details && Object.keys(item.details).length > 0 && (
                                                  <TabsContent value="details" className="m-0">
                                                    <div className="p-4 bg-gray-50">
                                                      <div className="rounded-md border border-gray-200 overflow-hidden bg-white">
                                                        <div className="px-3 py-3 grid grid-cols-2 gap-x-6 gap-y-2.5">
                                                          {Object.entries(item.details).map(([key, value]) => (
                                                            <div key={key}>
                                                              <p className="text-[10px] font-medium uppercase tracking-wide text-gray-400 mb-0.5">{key}</p>
                                                              <p className="text-xs text-gray-700">{value}</p>
                                                            </div>
                                                          ))}
                                                        </div>
                                                      </div>
                                                    </div>
                                                  </TabsContent>
                                                )}

                                                {/* — Transactions — */}
                                                {itemTxs.length > 0 && (
                                                  <TabsContent value="transactions" className="m-0">
                                                    <div className="divide-y divide-gray-100 bg-white">
                                                      {itemTxs.map(tx => {
                                                        const typeMeta = {
                                                          payment:      { label: 'Paiement',      badgeCls: 'border-green-200 bg-green-50 text-green-700' },
                                                          refund:       { label: 'Remboursement', badgeCls: 'border-orange-200 bg-orange-50 text-orange-700' },
                                                          cancellation: { label: 'Annulation',    badgeCls: 'border-gray-200 bg-gray-100 text-gray-600' },
                                                        }[tx.type];
                                                        const hasDetails = !!(tx.requestId || tx.libelle || tx.requestStatus || tx.moduleInstance || tx.workspacePayee);
                                                        return (
                                                          <div key={tx.id}>
                                                            <div className="p-2 flex items-center gap-2.5">
                                                              <Badge variant="outline" className={`text-xs shrink-0 ${typeMeta.badgeCls}`}>{typeMeta.label}</Badge>
                                                              <span className="font-mono text-xs text-gray-400 truncate">{tx.ref}</span>
                                                              <span className="text-xs text-gray-400 shrink-0">{formatDate(tx.date)}</span>
                                                              {tx.note && <span className="text-xs text-gray-400 italic truncate">{tx.note}</span>}
                                                              <span className={`ml-auto text-sm font-semibold shrink-0 ${tx.amount < 0 ? 'text-orange-700' : tx.amount === 0 ? 'text-gray-400' : 'text-gray-900'}`}>
                                                                {tx.amount > 0 ? '+' : ''}{tx.amount.toFixed(2).replace('.', ',')} €
                                                              </span>
                                                              {tx.cardBrand && <span className="text-xs text-gray-400 shrink-0">{tx.cardBrand} ···· {tx.cardLast4}</span>}
                                                            </div>
                                                            {hasDetails && (
                                                              <div className="p-3 border-t border-gray-100 grid grid-cols-2 gap-x-6 gap-y-2.5">
                                                                {tx.date && (
                                                                  <div>
                                                                    <p className="text-[10px] font-medium uppercase tracking-wide text-gray-400 mb-0.5">Date UTC</p>
                                                                    <p className="text-xs text-gray-700">{new Date(tx.date).toLocaleString('fr-FR', { timeZone: 'UTC', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' })}</p>
                                                                  </div>
                                                                )}
                                                                {tx.requestId && (
                                                                  <div>
                                                                    <p className="text-[10px] font-medium uppercase tracking-wide text-gray-400 mb-0.5">Identifiant</p>
                                                                    <p className="text-xs font-mono text-gray-700">{tx.requestId}</p>
                                                                  </div>
                                                                )}
                                                                {tx.libelle && (
                                                                  <div className="col-span-2">
                                                                    <p className="text-[10px] font-medium uppercase tracking-wide text-gray-400 mb-0.5">Libellé</p>
                                                                    <p className="text-xs text-gray-700">{tx.libelle}</p>
                                                                  </div>
                                                                )}
                                                                {tx.requestStatus && (
                                                                  <div>
                                                                    <p className="text-[10px] font-medium uppercase tracking-wide text-gray-400 mb-0.5">Statut</p>
                                                                    <p className="text-xs text-gray-700">{tx.requestStatus}</p>
                                                                  </div>
                                                                )}
                                                                {tx.cardBrand && (
                                                                  <div>
                                                                    <p className="text-[10px] font-medium uppercase tracking-wide text-gray-400 mb-0.5">Carte</p>
                                                                    <p className="text-xs text-gray-700">{tx.cardBrand} ···· {tx.cardLast4}</p>
                                                                  </div>
                                                                )}
                                                                {tx.moduleInstance && (
                                                                  <div className="col-span-2">
                                                                    <p className="text-[10px] font-medium uppercase tracking-wide text-gray-400 mb-0.5">Module instance</p>
                                                                    <p className="text-xs text-gray-700">{tx.moduleInstance}</p>
                                                                  </div>
                                                                )}
                                                                {tx.workspacePayee && (
                                                                  <div>
                                                                    <p className="text-[10px] font-medium uppercase tracking-wide text-gray-400 mb-0.5">Workspace payee</p>
                                                                    <p className="text-xs text-gray-700">{tx.workspacePayee}</p>
                                                                  </div>
                                                                )}
                                                              </div>
                                                            )}
                                                            {tx.history && tx.history.length > 0 && (
                                                              <div className="border-t border-gray-100 p-3">
                                                                <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-400 mb-2">Historique</p>
                                                                <div className="rounded border border-gray-200 overflow-hidden">
                                                                  <table className="w-full text-xs border-collapse">
                                                                    <thead>
                                                                      <tr className="bg-gray-50 border-b border-gray-200">
                                                                        {(['Date', 'Type', 'Code', 'Info'] as const).map(h => (
                                                                          <th key={h} className="p-2 text-left text-[10px] font-medium uppercase tracking-wide text-gray-400">{h}</th>
                                                                        ))}
                                                                      </tr>
                                                                    </thead>
                                                                    <tbody className="divide-y divide-gray-100 bg-white">
                                                                      {tx.history.map(entry => {
                                                                        const typeCls: Record<string, string> = {
                                                                          Information: 'border-blue-200 bg-blue-50 text-blue-700',
                                                                          Warning: 'border-amber-200 bg-amber-50 text-amber-700',
                                                                          Error: 'border-red-200 bg-red-50 text-red-700',
                                                                        };
                                                                        const badgeCls = typeCls[entry.entryType] ?? 'border-gray-200 bg-gray-50 text-gray-600';
                                                                        return (
                                                                          <tr key={entry.id}>
                                                                            <td className="p-2 text-[10px] text-gray-400 tabular-nums whitespace-nowrap align-top">
                                                                              {new Date(entry.date).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: '2-digit' })}
                                                                            </td>
                                                                            <td className="p-2 whitespace-nowrap align-top">
                                                                              <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded border ${badgeCls}`}>
                                                                                {entry.entryType}
                                                                              </span>
                                                                            </td>
                                                                            <td className="p-2 whitespace-nowrap align-top">
                                                                              <span className="font-mono text-[10px] text-gray-500 bg-gray-100 rounded px-1.5 py-0.5">
                                                                                {entry.code}
                                                                              </span>
                                                                            </td>
                                                                            <td className="p-2 align-top">
                                                                              <p className="text-xs text-gray-700 mb-0">{entry.info}</p>
                                                                            </td>
                                                                          </tr>
                                                                        );
                                                                      })}
                                                                    </tbody>
                                                                  </table>
                                                                </div>
                                                                {tx.history.map(entry => entry.details && Object.keys(entry.details).length > 0 && (
                                                                  <div key={`${entry.id}-details`} className="flex flex-wrap items-center gap-1.5 mt-2">
                                                                    {Object.entries(entry.details).map(([k, v], i, arr) => (
                                                                      <span key={k} className="inline-flex items-center gap-1.5">
                                                                        <span className="inline-flex flex-col text-[10px] bg-gray-100 rounded px-2 py-1 leading-tight">
                                                                          <span className="text-gray-400 uppercase tracking-wide" style={{ fontSize: '9px' }}>{k}</span>
                                                                          <span className="text-gray-700 font-medium">{v}</span>
                                                                        </span>
                                                                        {i < arr.length - 1 && <span className="text-gray-400 text-[10px]">→</span>}
                                                                      </span>
                                                                    ))}
                                                                  </div>
                                                                ))}
                                                              </div>
                                                            )}
                                                            {tx.traces && tx.traces.length > 0 && (
                                                              <div className="border-t border-gray-100">
                                                                <button
                                                                  className="w-full flex items-center justify-between px-3 py-2 text-xs text-gray-500 hover:bg-gray-50 transition-colors"
                                                                  onClick={() => setOpenTracesTxId(openTracesTxId === tx.id ? null : tx.id)}
                                                                >
                                                                  <span className="flex items-center gap-1.5 font-medium">
                                                                    <Clock className="h-3 w-3" />
                                                                    Traces ({tx.traces.length})
                                                                  </span>
                                                                  <ChevronDown className={`h-3 w-3 transition-transform duration-200 ${openTracesTxId === tx.id ? 'rotate-180' : ''}`} />
                                                                </button>
                                                                {openTracesTxId === tx.id && (
                                                                  <div className="px-3 pb-3">
                                                                    <div className="pl-1">
                                                                      {tx.traces.map((step) => (
                                                                        <div key={step.id} className="flex items-center gap-3 py-1">
                                                                          <span className="font-mono text-[10px] text-gray-400 w-14 shrink-0 tabular-nums">{step.time}</span>
                                                                          <div className="h-1.5 w-1.5 rounded-full bg-gray-300 shrink-0" />
                                                                          <span className="text-xs text-gray-700">{step.label}</span>
                                                                        </div>
                                                                      ))}
                                                                    </div>
                                                                  </div>
                                                                )}
                                                              </div>
                                                            )}
                                                          </div>
                                                        );
                                                      })}
                                                    </div>
                                                  </TabsContent>
                                                )}
                                              </Tabs>
                                            );
                                          })()}
                                        </div>
                                      </CollapsibleContent>
                                    </div>
                                  </Collapsible>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })
                    }

                    <Separator className="my-1" />

                    <div className="flex justify-between px-1 pt-1">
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

    {/* Ticket preview modal — from scratch */}
    {ticketPreviewItem && (() => {
      const ts = ticketPreviewItem.ticketStatus ? getTicketStatusBadge(ticketPreviewItem.ticketStatus) : null;
      // QR code 21×21 inline SVG
      const qr: number[][] = [
        [1,1,1,1,1,1,1,0,1,0,1,1,0,0,1,1,1,1,1,1,1],
        [1,0,0,0,0,0,1,0,0,1,0,1,0,0,1,0,0,0,0,0,1],
        [1,0,1,1,1,0,1,0,1,0,1,0,1,0,1,0,1,1,1,0,1],
        [1,0,1,1,1,0,1,0,0,1,1,1,0,0,1,0,1,1,1,0,1],
        [1,0,1,1,1,0,1,0,1,0,0,1,1,0,1,0,1,1,1,0,1],
        [1,0,0,0,0,0,1,0,0,1,0,0,0,0,1,0,0,0,0,0,1],
        [1,1,1,1,1,1,1,0,1,0,1,0,1,0,1,1,1,1,1,1,1],
        [0,0,0,0,0,0,0,0,1,1,0,1,1,0,0,0,0,0,0,0,0],
        [1,0,1,1,0,1,1,1,1,0,1,0,1,1,1,0,1,1,0,0,1],
        [0,1,1,0,1,0,0,0,0,1,1,0,0,1,0,1,1,0,1,0,0],
        [1,1,0,1,0,0,1,1,1,0,0,1,1,0,1,0,0,1,0,1,1],
        [0,0,1,0,1,1,0,0,0,1,0,0,1,1,0,1,0,0,1,0,0],
        [1,0,1,1,1,0,1,1,1,0,1,0,1,0,1,1,0,1,1,0,1],
        [0,0,0,0,0,0,0,1,1,1,0,1,0,0,0,1,1,0,0,1,0],
        [1,1,1,1,1,1,1,0,0,0,1,0,1,0,1,0,1,1,0,1,1],
        [1,0,0,0,0,0,1,1,1,0,0,1,0,1,0,0,1,0,0,1,0],
        [1,0,1,1,1,0,1,0,0,1,1,0,1,0,1,0,0,1,1,0,1],
        [1,0,1,1,1,0,1,1,1,0,0,0,0,1,0,1,0,0,1,0,0],
        [1,0,1,1,1,0,1,0,0,1,1,0,1,0,1,0,1,1,0,1,1],
        [1,0,0,0,0,0,1,0,1,0,0,1,0,1,0,0,0,1,0,0,1],
        [1,1,1,1,1,1,1,1,0,0,1,0,1,0,1,1,0,1,1,0,1],
      ];
      const cell = 4; const pad = 4; const svgSz = 21 * cell + pad * 2;
      return (
        <div
          style={{ position: 'fixed', inset: 0, zIndex: 10000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          onClick={() => setTicketPreviewItem(null)}
        >
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.6)' }} />
          <div
            style={{padding: '20px', position: 'relative', zIndex: 1, width: '100%', maxWidth: '1060px', maxHeight: '98vh', overflowY: 'auto', background: 'white', borderRadius: '16px', boxShadow: '0 32px 80px rgba(0,0,0,0.4)', margin: '0 16px' }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <Ticket className="h-4 w-4 text-blue-600" />
                <span className="font-semibold text-gray-900 text-sm">Aperçu du billet</span>
              </div>
              <button onClick={() => setTicketPreviewItem(null)} className="text-gray-400 hover:text-gray-700 transition-colors">
                <XCircle className="h-5 w-5" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              {/* ══════════════ TICKET ══════════════ */}
              <div style={{ borderRadius: '14px', overflow: 'hidden', boxShadow: '0 6px 32px rgba(30,58,138,0.15)', border: '1px solid #bfdbfe' }}>

                {/* — En-tête coloré — */}
                <div style={{ background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 65%, #3b82f6 100%)', position: 'relative', overflow: 'hidden' }} className="p-6">
                  {/* cercles décoratifs */}
                  <div style={{ position: 'absolute', top: '-32px', right: '-32px', width: '120px', height: '120px', borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }} />
                  <div style={{ position: 'absolute', bottom: '-20px', left: '40%', width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(255,255,255,0.04)' }} />
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-1.5 mb-2">
                        <Ticket className="h-3 w-3 text-white" />
                        <span className="text-white text-[10px] font-bold uppercase tracking-[0.18em]">Billet de concert</span>
                      </div>
                      <h3 className="text-white font-black text-xl leading-snug">{sale.event.name}</h3>
                    </div>
                    {ts && (
                      <span className={`text-xs font-semibold p-1.5 rounded-full border shrink-0 ml-3 ${ts.className}`}>{ts.label}</span>
                    )}
                  </div>
                  <div className="flex flex-col gap-1.5 mt-4">
                    <div className="flex items-center gap-2 text-white text-sm">
                      <Clock className="h-3.5 w-3.5 shrink-0 text" />
                      <span className="font-medium capitalize">
                        {new Date(sale.representation.date).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                        {' · '}{sale.representation.time}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-white text-sm">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text" />
                      <span>{sale.representation.venue}</span>
                    </div>
                  </div>
                </div>

                {/* — Corps principal : info + QR — */}
                <div className="bg-white flex p-4">
                  {/* Colonne info */}
                  <div className="flex-1 p-5 space-y-4">
                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-gray-400 mb-1">Titulaire</p>
                      <p className="font-bold text-gray-900 text-base">{sale.customer.firstName} {sale.customer.lastName.toUpperCase()}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{sale.customer.email}</p>
                    </div>
                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-gray-400 mb-1">Catégorie</p>
                      <p className="font-semibold text-gray-900">{ticketPreviewItem.name}</p>
                      {ticketPreviewItem.placement?.zone && (
                        <p className="text-xs text-gray-500 mt-0.5">{ticketPreviewItem.placement.zone}</p>
                      )}
                    </div>
                    {(ticketPreviewItem.placement?.row || ticketPreviewItem.placement?.seat) && (
                      <div className="flex gap-6">
                        {ticketPreviewItem.placement?.row && (
                          <div>
                            <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-gray-400 mb-0.5">Rangée</p>
                            <p className="text-4xl font-black text-gray-900 leading-none">{ticketPreviewItem.placement.row}</p>
                          </div>
                        )}
                        {ticketPreviewItem.placement?.seat && (
                          <div>
                            <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-gray-400 mb-0.5">Siège</p>
                            <p className="text-4xl font-black text-gray-900 leading-none">{ticketPreviewItem.placement.seat}</p>
                          </div>
                        )}
                      </div>
                    )}
                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-gray-400 mb-0.5">Prix</p>
                      <p className="text-2xl font-black text-blue-700">{ticketPreviewItem.totalPrice.toFixed(2)} €</p>
                    </div>
                  </div>

                  {/* Séparateur perforé */}
                  <div style={{ width: '1px', alignSelf: 'stretch', backgroundImage: 'repeating-linear-gradient(to bottom, #e5e7eb 0px, #e5e7eb 6px, transparent 6px, transparent 12px)', margin: '16px 0' }} />

                  {/* Colonne QR */}
                  <div className="p-5 flex flex-col items-center justify-center gap-2" style={{ minWidth: '128px' }}>
                    <svg width={svgSz} height={svgSz} viewBox={`0 0 ${svgSz} ${svgSz}`} style={{ display: 'block', borderRadius: '6px' }}>
                      <rect width={svgSz} height={svgSz} fill="white" />
                      {qr.map((row, ri) => row.map((v, ci) => v ? (
                        <rect key={`${ri}-${ci}`} x={ci * cell + pad} y={ri * cell + pad} width={cell} height={cell} fill="#111827" />
                      ) : null))}
                    </svg>
                    <p className="text-[8px] font-mono text-gray-300 tracking-widest text-center">
                      {ticketPreviewItem.id.slice(-8).toUpperCase()}
                    </p>
                  </div>
                </div>

                {/* — Pied de billet — */}
                <div style={{ borderTop: '2px dashed #e5e7eb', background: '#f8fafc' }} className="p-3 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-green-500" />
                    <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">Billet électronique · 1 entrée</span>
                  </div>
                  <span className="text-[9px] font-mono text-gray-300">{sale.orderNumber}</span>
                </div>
              </div>
              {/* ══════════════════════════════════════ */}

              {/* Regénérer */}
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">Regénérer le billet</p>
                <div className="flex gap-2">
                  <select
                    value={ticketFormat}
                    onChange={(e) => setTicketFormat(e.target.value)}
                    className="flex-1 border border-gray-200 rounded-md p-2 text-sm text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="pdf">PDF standard</option>
                    <option value="html">HTML</option>
                    <option value="thermal80">Thermique 80 mm</option>
                    <option value="thermal58">Thermique 58 mm</option>
                  </select>
                  <button
                    disabled={isRegenerating}
                    onClick={() => {
                      setIsRegenerating(true);
                      setTimeout(() => {
                        setIsRegenerating(false);
                        setTicketPreviewItem(null);
                      }, 1500);
                    }}
                    className="flex items-center gap-2 p-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-70 disabled:cursor-not-allowed text-white text-sm font-medium rounded-md transition-colors whitespace-nowrap"
                  >
                    <RotateCcw className={`h-4 w-4 ${isRegenerating ? 'animate-spin' : ''}`} />
                    {isRegenerating ? 'Génération…' : 'Regénérer'}
                  </button>
                </div>
              </div>

              {/* Footer */}
              <div className="flex justify-end gap-2 border-t border-gray-100 p-4" style={{ margin: '0 -20px -20px', padding: '16px 20px 20px' }}>
                <button onClick={() => setTicketPreviewItem(null)} className="p-2 border border-gray-200 rounded-md text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                  Fermer
                </button>
                <button className="flex items-center gap-2 p-2 border border-gray-200 rounded-md text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                  <Send className="h-4 w-4" />
                  Renvoyer par email
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    })()}

    {/* Item detail drawer */}

    <Sheet open={!!selectedItem} onOpenChange={(open: boolean) => { if (!open) setSelectedItem(null); }}>
      <SheetContent side="right" className="sm:max-w-md flex flex-col p-0">
        {selectedItem && (() => {
          const ItemIcon = getItemIcon(selectedItem.type);
          const colors = getItemColors(selectedItem.type);
          const statusBadge = getItemStatusBadge(selectedItem.status);
          const actions = getAvailableActions(selectedItem);
          return (
            <>
              <SheetHeader className="border-b border-gray-200 px-6 py-5">
                <div className="flex items-center gap-3 mb-2">
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${colors.bg}`}>
                    <ItemIcon className={`h-5 w-5 ${colors.icon}`} />
                  </div>
                  <div className="min-w-0">
                    <SheetTitle className="text-base leading-tight">{selectedItem.name}</SheetTitle>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="outline" className={`text-xs ${colors.badge}`}>{getItemTypeLabel(selectedItem.type)}</Badge>
                      <Badge variant="outline" className={`text-xs ${statusBadge.className}`}>{statusBadge.label}</Badge>
                    </div>
                  </div>
                </div>
              </SheetHeader>

              <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
                {/* Price */}
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-2">Tarif</p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Prix unitaire</span>
                    <span className="text-gray-900">{selectedItem.unitPrice.toFixed(2)} €</span>
                  </div>
                  <div className="flex items-center justify-between text-sm mt-1">
                    <span className="text-gray-600">Quantité</span>
                    <span className="text-gray-900">{selectedItem.quantity}</span>
                  </div>
                  <Separator className="my-2" />
                  <div className="flex items-center justify-between font-medium">
                    <span className="text-gray-900">Total</span>
                    <span className="text-gray-900">{selectedItem.totalPrice.toFixed(2)} €</span>
                  </div>
                </div>

                {/* Placement (tickets only) */}
                {selectedItem.placement && (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-2">Placement</p>
                    <div className="rounded-lg border border-blue-100 bg-blue-50 px-4 py-3">
                      {selectedItem.placement.zone && (
                        <div className="flex items-center gap-1.5 text-sm text-blue-700 mb-3">
                          <MapPin className="h-3.5 w-3.5 shrink-0" />
                          <span>{selectedItem.placement.zone}</span>
                        </div>
                      )}
                      <div className="flex gap-6">
                        {selectedItem.placement.row && (
                          <div>
                            <div className="text-xs uppercase tracking-wide text-blue-400 mb-0.5">Rangée</div>
                            <div className="text-2xl font-bold text-blue-900 leading-none">{selectedItem.placement.row}</div>
                          </div>
                        )}
                        {selectedItem.placement.seat && (
                          <div>
                            <div className="text-xs uppercase tracking-wide text-blue-400 mb-0.5">Siège</div>
                            <div className="text-2xl font-bold text-blue-900 leading-none">{selectedItem.placement.seat}</div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Ticket status */}
                {selectedItem.ticketStatus && (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-2">Statut du billet</p>
                    {(() => {
                      const ts = getTicketStatusBadge(selectedItem.ticketStatus!);
                      const TsIcon = ts.icon;
                      return (
                        <div className={`flex items-center gap-2 rounded-md border px-3 py-2 text-sm font-medium ${ts.className}`}>
                          <TsIcon className="h-4 w-4" />
                          {ts.label}
                        </div>
                      );
                    })()}
                  </div>
                )}

                {/* Details */}
                {selectedItem.details && Object.keys(selectedItem.details).length > 0 && (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-2">Détails du produit</p>
                    <div className="grid grid-cols-2 gap-2">
                      {Object.entries(selectedItem.details).map(([key, value]) => (
                        <div key={key} className="bg-gray-50 rounded-md px-3 py-2">
                          <div className="text-xs text-gray-400">{key}</div>
                          <div className="text-sm text-gray-900 font-medium">{value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Available actions */}
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-2">Opérations</p>
                  {actions.length > 0 ? (
                    <div className="space-y-2">
                      {actions.map((action, i) => {
                        const ActionIcon = action.icon;
                        return (
                          <div key={action.key}>
                            {action.separator && i > 0 && <Separator className="my-1" />}
                            <Button
                              variant="outline"
                              className={`w-full justify-start gap-2 ${action.className}`}
                            >
                              <ActionIcon className="h-4 w-4" />
                              {action.label}
                            </Button>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-400 italic">Aucune opération disponible</p>
                  )}
                </div>
              </div>

              <SheetFooter className="border-t border-gray-200 px-6 py-4">
                <Button variant="outline" className="w-full" onClick={() => setSelectedItem(null)}>
                  Fermer
                </Button>
              </SheetFooter>
            </>
          );
        })()}
      </SheetContent>
    </Sheet>

</>
  );
}
