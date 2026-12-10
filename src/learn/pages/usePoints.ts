import { useMemo } from "react";
import { PROBLEMS } from "../../tracks/python/problems";
import { useProgress as usePyProgress } from "../../tracks/python/progress";
import { useProgress as useSatProgress } from "../../tracks/sat/progress";
import { useLearnProgress } from "../progress";
import { computeStats, type Stats } from "../stats";

/** All progress across the site (lessons, Python track, SAT track), recomputed when any store changes. */
export function usePoints(): Stats {
  const learn = useLearnProgress();
  const py = usePyProgress();
  const sat = useSatProgress();
  return useMemo(() => computeStats(learn, py, sat, PROBLEMS), [learn, py, sat]);
}
