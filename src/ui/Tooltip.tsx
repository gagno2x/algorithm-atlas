import * as RTooltip from "@radix-ui/react-tooltip";
import type { ReactNode } from "react";

export const TooltipProvider = ({ children }: { children: ReactNode }) => (
  <RTooltip.Provider delayDuration={300} skipDelayDuration={200}>
    {children}
  </RTooltip.Provider>
);

/** T3 Note tooltip, enters from the trigger side. */
export function Tooltip({ content, children, side = "top" }: { content: ReactNode; children: ReactNode; side?: "top" | "bottom" | "left" | "right" }) {
  return (
    <RTooltip.Root>
      <RTooltip.Trigger asChild>{children}</RTooltip.Trigger>
      <RTooltip.Portal>
        <RTooltip.Content
          side={side}
          sideOffset={10}
          className="glass-note t-small tooltip-anim z-50 max-w-[18rem] px-3 py-2 text-glacier"
        >
          {content}
          <RTooltip.Arrow className="fill-[rgb(15_23_48/.9)]" width={12} height={6} />
        </RTooltip.Content>
      </RTooltip.Portal>
    </RTooltip.Root>
  );
}
