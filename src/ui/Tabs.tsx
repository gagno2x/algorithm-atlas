import * as RTabs from "@radix-ui/react-tabs";
import { motion } from "motion/react";
import { useId, type ReactNode } from "react";
import { SPRING } from "../motion/tokens";
import { cn } from "./cn";

export interface TabDef<T extends string> {
  id: T;
  label: string;
}

/** Text tabs with a glass lozenge that springs between them (Motion layoutId). */
export function Tabs<T extends string>({
  tabs,
  value,
  onChange,
  children,
  className,
  label,
}: {
  tabs: TabDef<T>[];
  value: T;
  onChange: (v: T) => void;
  children?: ReactNode;
  className?: string;
  label: string;
}) {
  const id = useId();
  return (
    <RTabs.Root value={value} onValueChange={(v) => onChange(v as T)} className={className}>
      <RTabs.List aria-label={label} className="glass-bench inline-flex gap-0.5 p-1">
        {tabs.map((tab) => (
          <RTabs.Trigger
            key={tab.id}
            value={tab.id}
            className={cn(
              "relative h-9 rounded-full px-4 text-[0.92rem] font-semibold whitespace-nowrap text-mist transition-colors duration-150 hover:text-glacier",
              value === tab.id && "text-glacier",
            )}
          >
            {value === tab.id && (
              <motion.span
                layoutId={`tab-${id}`}
                transition={SPRING}
                className="absolute inset-0 rounded-full border border-glacier/20 bg-glacier/10 shadow-[inset_0_1px_0_rgb(255_255_255/.15)]"
              />
            )}
            <span className="relative">{tab.label}</span>
          </RTabs.Trigger>
        ))}
      </RTabs.List>
      {children}
    </RTabs.Root>
  );
}

export const TabPanel = RTabs.Content;
