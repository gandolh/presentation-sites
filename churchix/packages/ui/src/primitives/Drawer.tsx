import { Drawer as BaseDrawer } from "@base-ui/react/drawer";
import type { ComponentProps, ReactElement, ReactNode } from "react";

type PopupProps = ComponentProps<typeof BaseDrawer.Popup>;

export interface DrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  trigger: ReactElement;
  swipeDirection?: "up" | "down";
  initialFocus?: PopupProps["initialFocus"];
  finalFocus?: PopupProps["finalFocus"];
  container?: ComponentProps<typeof BaseDrawer.Portal>["container"];
  titleClassName?: string;
  closeLabel?: string;
  closeClassName?: string;
  closeIcon?: ReactNode;
  backdropClassName?: string;
  viewportClassName: string;
  popupClassName: string;
  children: ReactNode;
}

export function Drawer({
  open,
  onOpenChange,
  title,
  trigger,
  swipeDirection = "up",
  initialFocus,
  finalFocus,
  container,
  titleClassName = "sr-only",
  closeLabel,
  closeClassName,
  closeIcon,
  backdropClassName,
  viewportClassName,
  popupClassName,
  children,
}: DrawerProps) {
  return (
    <BaseDrawer.Root open={open} onOpenChange={onOpenChange} swipeDirection={swipeDirection}>
      <BaseDrawer.Trigger render={trigger} />
      <BaseDrawer.Portal container={container}>
        {backdropClassName && <BaseDrawer.Backdrop className={backdropClassName} />}
        <BaseDrawer.Viewport className={viewportClassName}>
          <BaseDrawer.Popup
            initialFocus={initialFocus}
            finalFocus={finalFocus}
            className={
              "outline-none [transform:translateY(var(--drawer-swipe-movement-y))] motion-safe:transition-[opacity,transform] motion-safe:duration-200 data-swiping:duration-0 data-starting-style:opacity-0 data-ending-style:opacity-0 " +
              (swipeDirection === "up"
                ? "data-starting-style:[transform:translateY(-8px)] data-ending-style:[transform:translateY(-8px)] "
                : "data-starting-style:[transform:translateY(8px)] data-ending-style:[transform:translateY(8px)] ") +
              popupClassName
            }
          >
            {closeLabel ? (
              <div className="mb-2 flex items-center justify-between">
                <BaseDrawer.Title className={titleClassName}>{title}</BaseDrawer.Title>
                <BaseDrawer.Close aria-label={closeLabel} className={closeClassName}>
                  {closeIcon}
                </BaseDrawer.Close>
              </div>
            ) : (
              <BaseDrawer.Title className={titleClassName}>{title}</BaseDrawer.Title>
            )}
            <BaseDrawer.Content render={<nav aria-label="Meniu navigare" />} className="flex flex-col gap-1">
              {children}
            </BaseDrawer.Content>
          </BaseDrawer.Popup>
        </BaseDrawer.Viewport>
      </BaseDrawer.Portal>
    </BaseDrawer.Root>
  );
}
