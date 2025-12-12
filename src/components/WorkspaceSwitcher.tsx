import { Building2, ChevronDown, Check } from 'lucide-react';
import { useState } from 'react';

interface Workspace {
  id: string;
  name: string;
  logo?: string;
  color: string;
}

interface WorkspaceSwitcherProps {
  currentWorkspace: Workspace;
  workspaces: Workspace[];
  onWorkspaceChange: (workspaceId: string) => void;
}

export function WorkspaceSwitcher({ currentWorkspace, workspaces, onWorkspaceChange }: WorkspaceSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (workspaceId: string) => {
    setIsOpen(false);
    onWorkspaceChange(workspaceId);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors border border-gray-200"
      >
        <div 
          className="w-8 h-8 rounded-lg flex items-center justify-center text-white"
          style={{ backgroundColor: currentWorkspace.color }}
        >
          {currentWorkspace.logo ? (
            <img src={currentWorkspace.logo} alt={currentWorkspace.name} className="w-full h-full rounded-lg" />
          ) : (
            <Building2 className="w-4 h-4" />
          )}
        </div>
        <div className="flex-1 text-left">
          <div className="text-xs text-gray-500 uppercase">Workspace</div>
          <div className="text-gray-900">{currentWorkspace.name}</div>
        </div>
        <ChevronDown className="w-4 h-4 text-gray-500" />
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg border border-gray-200 shadow-lg z-20 max-h-96 overflow-auto">
            <div className="p-2">
              <div className="px-3 py-2 text-xs text-gray-500 uppercase">
                Changer de workspace
              </div>
              {workspaces.map((workspace) => (
                <button
                  key={workspace.id}
                  onClick={() => handleSelect(workspace.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors ${
                    currentWorkspace.id === workspace.id ? 'bg-gray-50' : ''
                  }`}
                >
                  <div 
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-white flex-shrink-0"
                    style={{ backgroundColor: workspace.color }}
                  >
                    {workspace.logo ? (
                      <img src={workspace.logo} alt={workspace.name} className="w-full h-full rounded-lg" />
                    ) : (
                      <Building2 className="w-4 h-4" />
                    )}
                  </div>
                  <span className="text-gray-900 flex-1 text-left">{workspace.name}</span>
                  {currentWorkspace.id === workspace.id && (
                    <Check className="w-4 h-4 text-gray-900" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
