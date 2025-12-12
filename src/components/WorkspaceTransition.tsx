import { Building2 } from 'lucide-react';
import { useEffect, useState } from 'react';

interface Workspace {
  id: string;
  name: string;
  logo?: string;
  color: string;
}

interface WorkspaceTransitionProps {
  workspace: Workspace;
  onComplete: () => void;
}

export function WorkspaceTransition({ workspace, onComplete }: WorkspaceTransitionProps) {
  const [stage, setStage] = useState<'entering' | 'showing' | 'exiting'>('entering');

  useEffect(() => {
    // Stage 1: Fade in
    const timer1 = setTimeout(() => {
      setStage('showing');
    }, 50);

    // Stage 2: Show workspace
    const timer2 = setTimeout(() => {
      setStage('exiting');
    }, 1200);

    // Stage 3: Fade out and complete
    const timer3 = setTimeout(() => {
      onComplete();
    }, 1600);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [onComplete]);

  return (
    <div 
      className={`fixed inset-0 z-50 flex items-center justify-center bg-white transition-opacity duration-400 ${
        stage === 'entering' ? 'opacity-0' : stage === 'showing' ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className="text-center">
        <div 
          className={`w-20 h-20 rounded-2xl mx-auto mb-4 flex items-center justify-center text-white transform transition-all duration-500 ${
            stage === 'showing' ? 'scale-100' : 'scale-75'
          }`}
          style={{ backgroundColor: workspace.color }}
        >
          {workspace.logo ? (
            <img src={workspace.logo} alt={workspace.name} className="w-full h-full rounded-2xl" />
          ) : (
            <Building2 className="w-10 h-10" />
          )}
        </div>
        <h2 
          className={`text-gray-900 mb-2 transform transition-all duration-500 delay-100 ${
            stage === 'showing' ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}
        >
          {workspace.name}
        </h2>
        <p 
          className={`text-gray-500 transform transition-all duration-500 delay-200 ${
            stage === 'showing' ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}
        >
          Chargement de votre workspace...
        </p>
      </div>
    </div>
  );
}
