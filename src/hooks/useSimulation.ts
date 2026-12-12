import { useState, useEffect, useCallback, useRef } from 'react';
import { PROCESS_STAGES } from '../data/processStages';
import { FACILITY_EQUIPMENT } from '../data/facilityEquipment';
import { ProcessStage, SimulationEventLog } from '../types';

export function useSimulation() {
  const [stages, setStages] = useState<ProcessStage[]>(PROCESS_STAGES);
  const [currentStageIndex, setCurrentStageIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [speedMultiplier, setSpeedMultiplier] = useState<number>(1);
  const [flowAnimationEnabled, setFlowAnimationEnabled] = useState<boolean>(true);
  const [selectedEquipmentId, setSelectedEquipmentId] = useState<string | null>(null);
  const [activeZoneId, setActiveZoneId] = useState<string>('ZONE_A');

  const [eventLogs, setEventLogs] = useState<SimulationEventLog[]>([
    {
      id: 'log-init',
      timestamp: new Date().toLocaleTimeString(),
      stageId: 1,
      stageName: 'System Boot',
      eventType: 'info',
      message: 'Shell2Clear Bioprocess Simulator initialized. Ready for command input.',
    },
  ]);

  const currentStage = stages[currentStageIndex];

  // Helper to append log
  const addLog = useCallback((stageId: number, stageName: string, eventType: SimulationEventLog['eventType'], message: string) => {
    setEventLogs(prev => [
      {
        id: `log-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
        timestamp: new Date().toLocaleTimeString(),
        stageId,
        stageName,
        eventType,
        message,
      },
      ...prev.slice(0, 99), // Keep latest 100 entries
    ]);
  }, []);

  // Update active zone and equipment when stage changes
  useEffect(() => {
    if (currentStage) {
      setActiveZoneId(currentStage.zoneId);
      if (currentStage.activeEquipment && currentStage.activeEquipment.length > 0) {
        setSelectedEquipmentId(currentStage.activeEquipment[0]);
      }
    }
  }, [currentStageIndex, currentStage]);

  // Simulation timer tick
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (isPlaying) {
      const intervalMs = Math.max(1000, 3000 / speedMultiplier);
      timerRef.current = setInterval(() => {
        setStages(prevStages => {
          const current = prevStages[currentStageIndex];
          const newProgress = Math.min(100, current.progressPercent + 25);

          if (newProgress >= 100) {
            // Stage completed!
            addLog(current.id, current.name, 'success', `Stage completed: Output "${current.outputMaterial}" produced.`);

            if (currentStageIndex < prevStages.length - 1) {
              const nextIdx = currentStageIndex + 1;
              setCurrentStageIndex(nextIdx);
              addLog(prevStages[nextIdx].id, prevStages[nextIdx].name, 'action', `Commencing ${prevStages[nextIdx].name}.`);
              return prevStages.map((st, i) => {
                if (i === currentStageIndex) return { ...st, status: 'completed', progressPercent: 100 };
                if (i === nextIdx) return { ...st, status: 'in_progress', progressPercent: 10 };
                return st;
              });
            } else {
              // Whole process completed!
              setIsPlaying(false);
              addLog(current.id, current.name, 'success', 'End-to-end circular bioprocess sequence completed successfully.');
              return prevStages.map(st => ({ ...st, status: 'completed', progressPercent: 100 }));
            }
          }

          return prevStages.map((st, i) => 
            i === currentStageIndex 
              ? { ...st, status: 'in_progress', progressPercent: newProgress }
              : st
          );
        });
      }, intervalMs);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, currentStageIndex, speedMultiplier, addLog]);

  const start = useCallback(() => {
    setIsPlaying(true);
    addLog(currentStage.id, currentStage.name, 'action', `Simulation running at ${speedMultiplier}x speed.`);
  }, [currentStage, speedMultiplier, addLog]);

  const pause = useCallback(() => {
    setIsPlaying(false);
    addLog(currentStage.id, currentStage.name, 'warning', `Simulation paused at stage ${currentStage.id}.`);
  }, [currentStage, addLog]);

  const resume = useCallback(() => {
    setIsPlaying(true);
    addLog(currentStage.id, currentStage.name, 'action', `Simulation resumed.`);
  }, [currentStage, addLog]);

  const reset = useCallback(() => {
    setIsPlaying(false);
    setCurrentStageIndex(0);
    setStages(PROCESS_STAGES.map(st => ({ ...st, status: 'pending', progressPercent: 0 })));
    addLog(1, PROCESS_STAGES[0].name, 'info', 'Simulation reset to Stage 1.');
  }, [addLog]);

  const goToStage = useCallback((index: number) => {
    if (index >= 0 && index < PROCESS_STAGES.length) {
      setCurrentStageIndex(index);
      setStages(prev => prev.map((st, i) => {
        if (i < index) return { ...st, status: 'completed', progressPercent: 100 };
        if (i === index) return { ...st, status: 'in_progress', progressPercent: 0 };
        return { ...st, status: 'pending', progressPercent: 0 };
      }));
      addLog(PROCESS_STAGES[index].id, PROCESS_STAGES[index].name, 'action', `Jumped to Stage ${index + 1}: ${PROCESS_STAGES[index].name}`);
    }
  }, [addLog]);

  const nextStage = useCallback(() => {
    if (currentStageIndex < PROCESS_STAGES.length - 1) {
      goToStage(currentStageIndex + 1);
    }
  }, [currentStageIndex, goToStage]);

  const previousStage = useCallback(() => {
    if (currentStageIndex > 0) {
      goToStage(currentStageIndex - 1);
    }
  }, [currentStageIndex, goToStage]);

  const toggleFlowAnimation = useCallback(() => {
    setFlowAnimationEnabled(prev => !prev);
  }, []);

  const clearLogs = useCallback(() => {
    setEventLogs([]);
  }, []);

  // Selected equipment details
  const selectedEquipment = FACILITY_EQUIPMENT.find(eq => eq.id === selectedEquipmentId) || null;

  return {
    stages,
    currentStage,
    currentStageIndex,
    totalStages: stages.length,
    overallProgress: Math.round(((currentStageIndex + (currentStage?.progressPercent || 0) / 100) / stages.length) * 100),
    isPlaying,
    speedMultiplier,
    flowAnimationEnabled,
    selectedEquipmentId,
    selectedEquipment,
    activeZoneId,
    eventLogs,
    start,
    pause,
    resume,
    reset,
    goToStage,
    nextStage,
    previousStage,
    setSpeedMultiplier,
    setSelectedEquipmentId,
    setActiveZoneId,
    toggleFlowAnimation,
    clearLogs,
    addLog,
  };
}
