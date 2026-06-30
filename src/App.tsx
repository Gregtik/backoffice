import { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { Dashboard } from "./components/Dashboard";
import { EventsList } from "./components/EventsList";
import { EventDetail } from "./components/EventDetail";
import { TicketsList } from "./components/TicketsList";
import { Venues } from "./components/Venues";
import { PricingTypes } from "./components/pricing/PricingTypes";
import { PricingRates } from "./components/pricing/PricingRates";
import { PricingPromo } from "./components/pricing/PricingPromo";
import { Orders } from "./components/sales/Orders";
import { Sales } from "./components/sales/Sales";
import { SaleDetail } from "./components/sales/SaleDetail";
import { Customers } from "./components/sales/Customers";
import { CustomerDetail } from "./components/sales/CustomerDetail";
import { AccessControl } from "./components/AccessControl";
import { CustomFields } from "./components/audience/CustomFields";
import { Templates } from "./components/audience/Templates";
import { Labels } from "./components/audience/Labels";
import { ConnectedModules } from "./components/modules/ConnectedModules";
import { ModuleStore } from "./components/modules/ModuleStore";
import { SalesReports } from "./components/reports/SalesReports";
import { AccessReports } from "./components/reports/AccessReports";
import { ChannelPerformance } from "./components/reports/ChannelPerformance";
import { AccountingExports } from "./components/reports/AccountingExports";
import { Accounting } from "./components/Accounting";
import { Collaborators } from "./components/config/Collaborators";
import { Roles } from "./components/config/Roles";
import { Assets } from "./components/config/Assets";
import { MyModules } from "./components/developer/MyModules";
import { ApiKeys } from "./components/developer/ApiKeys";
import { WorkspaceTransition } from "./components/WorkspaceTransition";
import { TopBar } from "./components/TopBar";

interface Workspace {
  id: string;
  name: string;
  logo?: string;
  color: string;
}

// Mock workspaces data
const WORKSPACES: Workspace[] = [
  { id: "1", name: "Festival Paris Jazz", color: "#6366f1" },
  { id: "2", name: "Théâtre National", color: "#ec4899" },
  { id: "3", name: "Sport Events Pro", color: "#10b981" },
  { id: "4", name: "Concerts & Live", color: "#f59e0b" },
];

export default function App() {
  const [currentView, setCurrentView] = useState("dashboard");
  const [selectedEventId, setSelectedEventId] = useState<
    string | null
  >(null);
  const [selectedSaleId, setSelectedSaleId] = useState<string | null>(null);
  const [selectedSaleInitialTab, setSelectedSaleInitialTab] = useState<'overview' | 'order' | 'customer'>('overview');
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null);
  const [currentWorkspace, setCurrentWorkspace] =
    useState<Workspace>(WORKSPACES[0]);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [nextWorkspace, setNextWorkspace] =
    useState<Workspace | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const handleSelectEvent = (eventId: string) => {
    setSelectedEventId(eventId);
  };

  const handleBackToEvents = () => {
    setSelectedEventId(null);
  };

  const handleSelectSale = (saleId: string) => {
    setSelectedSaleId(saleId);
    setSelectedSaleInitialTab('overview');
    setCurrentView("sales-sales");
  };

  const handleSelectOrder = (orderId: string) => {
    setSelectedSaleId(orderId);
    setSelectedSaleInitialTab('order');
    setCurrentView("sales-sales");
  };

  const handleBackToSales = () => {
    setSelectedSaleId(null);
  };

  const handleSelectCustomer = (customerId: string) => {
    setSelectedCustomerId(customerId);
    setCurrentView("sales-customers");
  };

  const handleBackToCustomers = () => {
    setSelectedCustomerId(null);
  };

  const handleNavigateToCustomerFromSale = (customerId: string) => {
    setSelectedCustomerId(customerId);
    setSelectedSaleId(null);
    setCurrentView("sales-customers");
  };

  const handleWorkspaceChange = (workspaceId: string) => {
    const workspace = WORKSPACES.find(
      (w) => w.id === workspaceId,
    );
    if (workspace && workspace.id !== currentWorkspace.id) {
      setNextWorkspace(workspace);
      setIsTransitioning(true);
    }
  };

  const handleTransitionComplete = () => {
    if (nextWorkspace) {
      setCurrentWorkspace(nextWorkspace);
      setNextWorkspace(null);
    }
    setIsTransitioning(false);
    // Reset to dashboard when changing workspace
    setCurrentView("dashboard");
    setSelectedEventId(null);
  };

  const handleToggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    // TODO: Implement dark mode styling
  };

  const renderView = () => {
    switch (currentView) {
      case "dashboard":
        return <Dashboard />;
      case "events":
        return selectedEventId ? (
          <EventDetail
            eventId={selectedEventId}
            onBack={handleBackToEvents}
          />
        ) : (
          <EventsList onSelectEvent={handleSelectEvent} />
        );
      case "tickets":
        return <TicketsList />;
      case "venues":
        return <Venues />;
      case "pricing-types":
        return <PricingTypes />;
      case "pricing-rates":
        return <PricingRates />;
      case "pricing-promo":
        return <PricingPromo />;
      case "sales-orders":
        return <Orders onSelectOrder={handleSelectOrder} />;
      case "sales-sales":
        return selectedSaleId ? (
          <SaleDetail
            saleId={selectedSaleId}
            onBack={handleBackToSales}
            onNavigateToCustomer={handleNavigateToCustomerFromSale}
            initialTab={selectedSaleInitialTab}
          />
        ) : (
          <Sales onSelectSale={handleSelectSale} />
        );
      case "sales-customers":
        return selectedCustomerId ? (
          <CustomerDetail
            customerId={selectedCustomerId}
            onBack={handleBackToCustomers}
            onSelectSale={handleSelectSale}
          />
        ) : (
          <Customers onSelectCustomer={handleSelectCustomer} />
        );
      case "access-control":
        return <AccessControl />;
      case "audience-fields":
        return <CustomFields />;
      case "audience-templates":
        return <Templates />;
      case "audience-labels":
        return <Labels />;
      case "modules-connected":
        return <ConnectedModules />;
      case "modules-store":
        return <ModuleStore />;
      case "reports-sales":
        return <SalesReports />;
      case "reports-access":
        return <AccessReports />;
      case "reports-channels":
        return <ChannelPerformance />;
      case "reports-exports":
        return <AccountingExports />;
      case "accounting":
        return <Accounting />;
      case "config-collaborators":
        return <Collaborators />;
      case "config-roles":
        return <Roles />;
      case "config-assets":
        return <Assets />;
      case "developer-modules":
        return <MyModules />;
      case "developer-api":
        return <ApiKeys />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <>
      <div className="flex h-screen bg-gray-50">
        <Sidebar
          currentView={currentView}
          onNavigate={setCurrentView}
          currentWorkspace={currentWorkspace}
          workspaces={WORKSPACES}
          onWorkspaceChange={handleWorkspaceChange}
        />

        <div className="flex-1 flex flex-col overflow-hidden">
          <TopBar 
            isDarkMode={isDarkMode}
            onToggleDarkMode={handleToggleDarkMode}
          />
          <main className="flex-1 overflow-auto">
            <div className="p-8">{renderView()}</div>
          </main>
        </div>
      </div>

      {isTransitioning && nextWorkspace && (
        <WorkspaceTransition
          workspace={nextWorkspace}
          onComplete={handleTransitionComplete}
        />
      )}
    </>
  );
}