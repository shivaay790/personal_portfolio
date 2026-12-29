import React from 'react';
import HomeContent from '@/components/HomeContent';
import SnakeTrailToggle from '@/components/SnakeTrailToggle';
import EasterEggStar from '@/components/easter-egg/EasterEggStar';
import NeonCursorBackground from '@/components/NeonCursorBackground';
import WormholeExact from '@/components/WormholeExact';
import PortalTransition from '@/components/PortalTransition';
import CursorSwitcher from '@/components/CursorSwitcher';
import ProjectExplorer3D from '@/components/ProjectExplorer3D';
import ProjectLauncher from '@/components/ProjectLauncher';
import SafeEffect from '@/components/SafeEffect';
import { hasWebGL } from '@/lib/webgl';

const Index = () => {
  // The 3D intro plays on top of the page; without WebGL there is no intro.
  const [splashDone, setSplashDone] = React.useState(() => !hasWebGL());
  const [showWormhole, setShowWormhole] = React.useState(false);
  const [showProjectExplorer, setShowProjectExplorer] = React.useState(false);
  const [launchingProject, setLaunchingProject] = React.useState<any>(null);

  const handleExploreProjects = () => {
    if (!hasWebGL()) {
      // No 3D here: the same projects are listed on the page.
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    setShowWormhole(true);
  };

  const handleWormholeComplete = () => {
    setShowWormhole(false);
    setShowProjectExplorer(true);
  };

  const handleProjectLaunch = (project: any) => {
    setShowProjectExplorer(false);
    setLaunchingProject(project);
  };

  const handleLaunchComplete = () => {
    setLaunchingProject(null);
    setShowProjectExplorer(true); // Return to 3D explorer
  };

  const handleLaunchError = (error: string) => {
    console.error('Project launch failed:', error);
    // You can add more sophisticated error handling here
    setLaunchingProject(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <SafeEffect>
        <NeonCursorBackground />
      </SafeEffect>

      {/* Initial 3D intro, over the page */}
      {!splashDone && (
        <SafeEffect onError={() => setSplashDone(true)}>
          <WormholeExact key="splash" durationMs={5000} onDone={() => setSplashDone(true)} />
        </SafeEffect>
      )}

      {/* Portal transition to project explorer */}
      {showWormhole && splashDone && (
        <SafeEffect onError={() => setShowWormhole(false)}>
          <PortalTransition key="explorer-transition" durationMs={5000} onDone={handleWormholeComplete} />
        </SafeEffect>
      )}

      {/* Main portfolio content: always there, also under the intro */}
      {!showWormhole && !showProjectExplorer && !launchingProject && (
        <>
          {splashDone && (
            <SafeEffect>
              <SnakeTrailToggle />
              <EasterEggStar />
              <CursorSwitcher />
            </SafeEffect>
          )}
          <HomeContent onExploreProjects={handleExploreProjects} />
        </>
      )}

      {/* 3D Project Explorer */}
      {showProjectExplorer && (
        <SafeEffect onError={() => setShowProjectExplorer(false)}>
          <ProjectExplorer3D
            onExit={() => setShowProjectExplorer(false)}
            onProjectLaunch={handleProjectLaunch}
          />
        </SafeEffect>
      )}

      {/* Project Launcher */}
      {launchingProject && (
        <ProjectLauncher
          project={launchingProject}
          onComplete={handleLaunchComplete}
          onError={handleLaunchError}
        />
      )}
    </div>
  );
};

export default Index;
