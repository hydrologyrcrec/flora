"use client";

import type { ReactNode } from "react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@radix-ui/react-collapsible";
import { ChevronUp } from "lucide-react";

import {
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";

type SidebarItemVariant = "menu-item" | "sub-item" | "none";

interface SidebarCollapsibleSectionProps {
  title: ReactNode;
  children: ReactNode;
  icon?: ReactNode;

  /**
   * Supply both `open` and `onOpenChange` for a controlled collapsible.
   * Omit them when Radix should manage the open state internally.
   */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;

  /**
   * Determines which sidebar item wrapper surrounds the trigger/content.
   */
  itemVariant?: SidebarItemVariant;

  /**
   * Adds SidebarMenuSub around the collapsible content.
   */
  indentContent?: boolean;

  className?: string;
  triggerClassName?: string;
  titleClassName?: string;
  contentClassName?: string;
  chevronClassName?: string;
}

const DEFAULT_TRIGGER_CLASS_NAME =
  "flex w-full items-center justify-between rounded-md px-2 py-2 text-lg font-semibold transition hover:bg-muted/60";

function joinClassNames(
  ...classNames: Array<string | undefined | false>
): string {
  return classNames.filter(Boolean).join(" ");
}

export default function SidebarCollapsibleSection({
  title,
  children,
  icon,
  open,
  onOpenChange,
  itemVariant = "menu-item",
  indentContent = false,
  className,
  triggerClassName,
  titleClassName,
  contentClassName,
  chevronClassName,
}: SidebarCollapsibleSectionProps) {
  const content = (
    <CollapsibleContent className={contentClassName}>
      {children}
    </CollapsibleContent>
  );

  const collapsibleBody = (
    <>
      <CollapsibleTrigger
        className={joinClassNames(
          "group",
          DEFAULT_TRIGGER_CLASS_NAME,
          triggerClassName,
        )}
      >
        <span
          className={joinClassNames("flex items-center gap-2", titleClassName)}
        >
          {icon}
          {title}
        </span>

        <ChevronUp
          className={joinClassNames(
            "ml-2 h-4 w-4 shrink-0 transition-transform group-data-[state=open]:rotate-180",
            chevronClassName,
          )}
        />
      </CollapsibleTrigger>

      {indentContent ? <SidebarMenuSub>{content}</SidebarMenuSub> : content}
    </>
  );

  return (
    <Collapsible
      className={joinClassNames("group/collapsible", className)}
      open={open}
      onOpenChange={onOpenChange}
    >
      {itemVariant === "menu-item" && (
        <SidebarMenuItem>{collapsibleBody}</SidebarMenuItem>
      )}

      {itemVariant === "sub-item" && (
        <SidebarMenuSubItem>{collapsibleBody}</SidebarMenuSubItem>
      )}

      {itemVariant === "none" && collapsibleBody}
    </Collapsible>
  );
}
