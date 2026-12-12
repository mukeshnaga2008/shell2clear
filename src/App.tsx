import React, { useState, useMemo } from 'react';
import { useSimulation } from './hooks/useSimulation';
import { useLocalStorage } from './hooks/useLocalStorage';
import {
  DEFAULT_MATERIAL_BALANCE_INPUTS,
  calculateMaterialBalance,
} from './lib/materialBalance';
import {
  DEFAULT_TREATMENT_INPUTS,
  evaluateWastewaterTreatment,
} from './lib/treatmentMetrics';
import {
  DEFAULT_OPERATING_COSTS,
  calculateEconomics,
} from './lib/economics';
import { MaterialBalanceInputs, WastewaterTreatmentInputs, OperatingCostsInputs } from './types';

// Common UI Components
import { Navbar } from './components/common/Navbar';
import { Sidebar, NavPageId } from './components/common/Sidebar';
import { EventLogDrawer } from './components/simulation/EventLogDrawer';
import { EquipmentDetailModal } from './components/common/EquipmentDetailModal';
import { FACILITY_EQUIPMENT } from './data/facilityEquipment';

// Pages
import { LandingPage } from './pages/LandingPage';
import { OverviewPage } from './pages/OverviewPage';
import { ProcessSimulatorPage } from './pages/ProcessSimulatorPage';
import { PlantViewer3DPage } from './pages/PlantViewer3DPage';
import { MaterialBalancePage } from './pages/MaterialBalancePage';
import { ChitosanProductionPage } from './pages/ChitosanProductionPage';
import { WastewaterTreatmentPage } from './pages/WastewaterTreatmentPage';
import { CostIntelligencePage } from './pages/CostIntelligencePage';
import { SustainabilityPage } from './pages/SustainabilityPage';
import { ExperimentalLabPage } from './pages/ExperimentalLabPage';
import { ReportsPage } from './pages/ReportsPage';
import { SettingsPage } from './pages/SettingsPage';

export function App() {
  const [showLandingPage, setShowLandingPage] = useState<boolean>(true);
  const [currentPage, setCurrentPage] = useState<NavPageId>('overview');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState<boolean>(false);
  const [isLogDrawerOpen, setIsLogDrawerOpen] = useState<boolean>(false);
  const [inspectedEquipmentId, setInspectedEquipmentId] = useState<string | null>(null);

  // Simulation Engine Hook
  const simulation = useSimulation();

  // Persistent Material Balance Inputs
  const [materialInputs, setMaterialInputs] = useLocalStorage<MaterialBalanceInputs>(
    's2c_material_inputs',
    DEFAULT_MATERIAL_BALANCE_INPUTS
  );

  // Live Computed Material Balance Outputs
  const materialOutputs = useMemo(() => {
    return calculateMaterialBalance(materialInputs);
  }, [materialInputs]);

  // Persistent Wastewater Treatment Inputs
  const [treatmentInputs, setTreatmentInputs] = useLocalStorage<WastewaterTreatmentInputs>(
    's2c_treatment_inputs',
    DEFAULT_TREATMENT_INPUTS
  );

  // Live Computed Treatment Results
  const treatmentResults = useMemo(() => {
    return evaluateWastewaterTreatment(treatmentInputs, 'illustrative');
  }, [treatmentInputs]);

  // Persistent Economics Inputs
  const [economicInputs, setEconomicInputs] = useLocalStorage<OperatingCostsInputs>(
    's2c_economic_inputs',
    DEFAULT_OPERATING_COSTS
  );

  // Live Computed Economics
  const economicOutputs = useMemo(() => {
    return calculateEconomics(
      economicInputs,
      materialOutputs.estimatedChitosanOutputKg,
      treatmentInputs.wastewaterVolumeM3,
      treatmentInputs.chitosanDosageMgL
    );
  }, [economicInputs, materialOutputs.estimatedChitosanOutputKg, treatmentInputs]);

  // Handle equipment inspection modal
  const inspectedEquipment = useMemo(() => {
    if (!inspectedEquipmentId) return null;
    return FACILITY_EQUIPMENT.find((eq) => eq.id === inspectedEquipmentId) || null;
  }, [inspectedEquipmentId]);

  // Handle reset all state
  const handleResetAllData = () => {
    setMaterialInputs(DEFAULT_MATERIAL_BALANCE_INPUTS);
    setTreatmentInputs(DEFAULT_TREATMENT_INPUTS);
    setEconomicInputs(DEFAULT_OPERATING_COSTS);
    simulation.reset();
  };

  // Switch to simulator and jump to specific stage
  const handleJumpToStage = (stageIndex: number) => {
    simulation.goToStage(stageIndex);
    setCurrentPage('simulator');
  };

  // If on landing page, render cinematic landing
  if (showLandingPage) {
    return (
      <LandingPage
        onEnterSimulation={() => {
          setShowLandingPage(false);
          setCurrentPage('overview');
          simulation.start();
        }}
        onExploreFacility={() => {
          setShowLandingPage(false);
          setCurrentPage('plant3d');
        }}
      />
    );
  }

  // Titles mapping
  const pageTitles: Record<NavPageId, string> = {
    overview: 'Industrial Command Center',
    simulator: 'Bioprocess Kinetics Simulator',
    plant3d: '3D Facility Plant Model',
    'material-balance': 'Material Balance & Stoichiometry',
    'chitosan-production': 'Chitosan Production & Quality Control',
    wastewater: 'Wastewater Treatment & Coagulation',
    'cost-intelligence': 'Cost Intelligence & Economics',
    sustainability: 'Sustainability & Circular Residuals',
    'experimental-lab': 'Experimental Laboratory & Jar Test Repository',
    reports: 'Technical Dossier & Export',
    settings: 'System Preferences & Cache',
  };

  return (
    <div className="min-h-screen bg-obsidian text-textPrimary flex relative overflow-x-hidden">
      {/* Background blueprint grid */}
      <div className="fixed inset-0 bg-grid-blueprint pointer-events-none opacity-40 z-0" />

      {/* Collapsible Sidebar */}
      <Sidebar
        currentPage={currentPage}
        onSelectPage={(page) => setCurrentPage(page)}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
        simulationProgress={simulation.overallProgress}
      />

      {/* Main Content Area */}
      <div
        className={`flex-1 flex flex-col min-h-screen transition-all duration-300 z-10 ${
          isSidebarCollapsed ? 'lg:pl-20' : 'lg:pl-72'
        }`}
      >
        {/* Top Navbar */}
        <Navbar
          currentPageTitle={pageTitles[currentPage]}
          currentStage={simulation.currentStage}
          isPlaying={simulation.isPlaying}
          onResetSimulation={simulation.reset}
          onExportReport={() => setCurrentPage('reports')}
          onToggleLogDrawer={() => setIsLogDrawerOpen(!isLogDrawerOpen)}
          logCount={simulation.eventLogs.length}
          onToggleSidebarMobile={() => setIsMobileSidebarOpen(true)}
        />

        {/* Page Content Viewport */}
        <main className="flex-1 p-4 lg:p-6 max-w-7xl w-full mx-auto">
          {currentPage === 'overview' && (
            <OverviewPage
              materialInputs={materialInputs}
              materialOutputs={materialOutputs}
              treatmentInputs={treatmentInputs}
              treatmentResults={treatmentResults}
              economicInputs={economicInputs}
              economicOutputs={economicOutputs}
              currentStage={simulation.currentStage}
              currentStageIndex={simulation.currentStageIndex}
              totalStages={simulation.totalStages}
              overallProgress={simulation.overallProgress}
              isPlaying={simulation.isPlaying}
              speedMultiplier={simulation.speedMultiplier}
              flowAnimationEnabled={simulation.flowAnimationEnabled}
              onStart={simulation.start}
              onPause={simulation.pause}
              onNext={simulation.nextStage}
              onPrevious={simulation.previousStage}
              onReset={simulation.reset}
              onSetSpeed={simulation.setSpeedMultiplier}
              onToggleFlowAnimation={simulation.toggleFlowAnimation}
              onSelectStageIndex={simulation.goToStage}
              stages={simulation.stages}
              onNavigateToPage={(p) => setCurrentPage(p)}
            />
          )}

          {currentPage === 'simulator' && (
            <ProcessSimulatorPage
              stages={simulation.stages}
              currentStage={simulation.currentStage}
              currentStageIndex={simulation.currentStageIndex}
              totalStages={simulation.totalStages}
              overallProgress={simulation.overallProgress}
              isPlaying={simulation.isPlaying}
              speedMultiplier={simulation.speedMultiplier}
              flowAnimationEnabled={simulation.flowAnimationEnabled}
              onStart={simulation.start}
              onPause={simulation.pause}
              onNext={simulation.nextStage}
              onPrevious={simulation.previousStage}
              onReset={simulation.reset}
              onSetSpeed={simulation.setSpeedMultiplier}
              onToggleFlowAnimation={simulation.toggleFlowAnimation}
              onSelectStageIndex={simulation.goToStage}
              eventLogs={simulation.eventLogs}
              onSelectEquipment={(id) => setInspectedEquipmentId(id)}
              onNavigateTo3D={() => setCurrentPage('plant3d')}
            />
          )}

          {currentPage === 'plant3d' && (
            <PlantViewer3DPage
              currentStage={simulation.currentStage}
              selectedEquipmentId={inspectedEquipmentId}
              onSelectEquipment={(id) => setInspectedEquipmentId(id)}
              flowAnimationEnabled={simulation.flowAnimationEnabled}
              speedMultiplier={simulation.speedMultiplier}
            />
          )}

          {currentPage === 'material-balance' && (
            <MaterialBalancePage
              inputs={materialInputs}
              outputs={materialOutputs}
              onUpdateInputs={(updated) => setMaterialInputs((prev) => ({ ...prev, ...updated }))}
            />
          )}

          {currentPage === 'chitosan-production' && (
            <ChitosanProductionPage
              materialOutputs={materialOutputs}
              economicOutputs={economicOutputs}
              currentStage={simulation.currentStage}
            />
          )}

          {currentPage === 'wastewater' && (
            <WastewaterTreatmentPage
              inputs={treatmentInputs}
              onUpdateInputs={(updated) => setTreatmentInputs((prev) => ({ ...prev, ...updated }))}
            />
          )}

          {currentPage === 'cost-intelligence' && (
            <CostIntelligencePage
              inputs={economicInputs}
              economicOutputs={economicOutputs}
              materialOutputs={materialOutputs}
              onUpdateInputs={(updated) => setEconomicInputs((prev) => ({ ...prev, ...updated }))}
            />
          )}

          {currentPage === 'sustainability' && (
            <SustainabilityPage materialOutputs={materialOutputs} />
          )}

          {currentPage === 'experimental-lab' && <ExperimentalLabPage />}

          {currentPage === 'reports' && (
            <ReportsPage
              materialInputs={materialInputs}
              materialOutputs={materialOutputs}
              treatmentInputs={treatmentInputs}
              treatmentResults={treatmentResults}
              economicInputs={economicInputs}
              economicOutputs={economicOutputs}
              currentStage={simulation.currentStage}
            />
          )}

          {currentPage === 'settings' && (
            <SettingsPage onResetAllData={handleResetAllData} />
          )}
        </main>
      </div>

      {/* Telemetry Logs Sliding Drawer */}
      <EventLogDrawer
        isOpen={isLogDrawerOpen}
        onClose={() => setIsLogDrawerOpen(false)}
        logs={simulation.eventLogs}
        onClearLogs={simulation.clearLogs}
      />

      {/* Equipment Engineering Specification Modal */}
      <EquipmentDetailModal
        equipment={inspectedEquipment}
        onClose={() => setInspectedEquipmentId(null)}
        onJumpToStage={handleJumpToStage}
      />
    </div>
  );
}

export default App;
