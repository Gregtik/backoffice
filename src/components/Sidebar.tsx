import {
  LayoutDashboard,
  Calendar,
  Ticket,
  MapPin,
  Tags,
  ShoppingCart,
  Shield,
  Users,
  Puzzle,
  FileText,
  Calculator,
  Settings,
  Code,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";
import { WorkspaceSwitcher } from "./WorkspaceSwitcher";

interface Workspace {
  id: string;
  name: string;
  logo?: string;
  color: string;
}

interface SidebarProps {
  currentView: string;
  onNavigate: (view: string) => void;
  currentWorkspace: Workspace;
  workspaces: Workspace[];
  onWorkspaceChange: (workspaceId: string) => void;
}

interface MenuItem {
  id: string;
  label: string;
  icon: any;
  children?: SubMenuItem[];
}

interface SubMenuItem {
  id: string;
  label: string;
}

export function Sidebar({
  currentView,
  onNavigate,
  currentWorkspace,
  workspaces,
  onWorkspaceChange,
}: SidebarProps) {
  const [openMenus, setOpenMenus] = useState<string[]>([]);

  const menuItems: MenuItem[] = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
    },
    { id: "events", label: "Évènements", icon: Calendar },
    {
      id: "venues",
      label: "Lieux de représentation",
      icon: MapPin,
    },
    {
      id: "pricing",
      label: "Tarification",
      icon: Tags,
      children: [
        { id: "pricing-types", label: "Types de tarifs" },
        { id: "pricing-rates", label: "Tarifs & commissions" },
        {
          id: "pricing-promo",
          label: "Codes promo / campagnes",
        },
      ],
    },
    {
      id: "sales",
      label: "Ventes",
      icon: ShoppingCart,
      children: [
        { id: "sales-orders", label: "Commandes" },
        { id: "sales-sales", label: "Ventes" },
        { id: "sales-customers", label: "Clients" },
      ],
    },
    {
      id: "access-control",
      label: "Contrôle d'accès",
      icon: Shield,
    },
    {
      id: "audience",
      label: "Audience/Communication",
      icon: Users,
      children: [
        {
          id: "audience-fields",
          label: "Champs personnalisés",
        },
        { id: "audience-templates", label: "Gabarits" },
        { id: "audience-labels", label: "Étiquettes" },
      ],
    },
    {
      id: "modules",
      label: "Modules",
      icon: Puzzle,
      children: [
        { id: "modules-connected", label: "Modules connectés" },
        { id: "modules-store", label: "Module store" },
      ],
    },
    {
      id: "reports",
      label: "Rapports",
      icon: FileText,
      children: [
        { id: "reports-sales", label: "Ventes" },
        { id: "reports-access", label: "Contrôle d'accès" },
        {
          id: "reports-channels",
          label: "Performance des canaux",
        },
        { id: "reports-exports", label: "Exports comptables" },
      ],
    },
    {
      id: "accounting",
      label: "Comptabilité",
      icon: Calculator,
    },
    {
      id: "config",
      label: "Configuration",
      icon: Settings,
      children: [
        { id: "config-collaborators", label: "Collaborateurs" },
        { id: "config-roles", label: "Rôles & autorisations" },
        { id: "config-assets", label: "Images / Assets" },
      ],
    },
    {
      id: "developer",
      label: "Espace développeur",
      icon: Code,
      children: [
        { id: "developer-modules", label: "Mes modules" },
        { id: "developer-api", label: "Mes clés d'API" },
      ],
    },
  ];

  const toggleMenu = (menuId: string) => {
    setOpenMenus((prev) =>
      prev.includes(menuId)
        ? prev.filter((id) => id !== menuId)
        : [...prev, menuId],
    );
  };

  const isMenuOpen = (menuId: string) =>
    openMenus.includes(menuId);

  return (
    <aside className="w-72 bg-white border-r border-gray-200 h-screen overflow-auto flex flex-col">
      <div className="p-6">
        <WorkspaceSwitcher
          currentWorkspace={currentWorkspace}
          workspaces={workspaces}
          onWorkspaceChange={onWorkspaceChange}
        />
      </div>

      <nav className="px-4 pb-6 flex-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          const hasChildren =
            item.children && item.children.length > 0;
          const isOpen = isMenuOpen(item.id);

          return (
            <div key={item.id} className="mb-1">
              <button
                onClick={() => {
                  if (hasChildren) {
                    toggleMenu(item.id);
                  } else {
                    onNavigate(item.id);
                  }
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive && !hasChildren
                    ? "bg-gray-900 text-white"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="flex-1 text-left">
                  {item.label}
                </span>
                {hasChildren &&
                  (isOpen ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  ))}
              </button>

              {hasChildren && isOpen && (
                <div className="ml-4 mt-1 space-y-1">
                  {item.children!.map((child) => {
                    const isChildActive =
                      currentView === child.id;
                    return (
                      <button
                        key={child.id}
                        onClick={() => onNavigate(child.id)}
                        className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg text-sm transition-colors ${
                          isChildActive
                            ? "bg-gray-900 text-white"
                            : "text-gray-600 hover:bg-gray-100"
                        }`}
                      >
                        <span className="ml-8">
                          {child.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </aside>
  );
}