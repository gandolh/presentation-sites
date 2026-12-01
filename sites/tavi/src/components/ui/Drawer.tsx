import { Drawer as BaseDrawer } from "@base-ui/react/drawer";
import type { ComponentProps, ReactElement, ReactNode } from "react";

type PopupProps = ComponentProps<typeof BaseDrawer.Popup>;

export interface DrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  titleClassName?: string;
  trigger: ReactElement;
  initialFocus?: PopupProps["initialFocus"];
  finalFocus?: PopupProps["finalFocus"];
  container?: ComponentProps<typeof BaseDrawer.Portal>["container"];
  backdropClassName?: string;
  viewportClassName: string;
  popupClassName: string;
  children: ReactNode;
}

export function Drawer({
  open,
  onOpenChange,
  title,
  titleClassName = "sr-only",
  trigger,
  initialFocus,
  finalFocus,
  container,
  backdropClassName,
  viewportClassName,
  popupClassName,
  children,
}: DrawerProps) {
  return (
    <BaseDrawer.Root open={open} onOpenChange={onOpenChange} swipeDirection="up">
      <BaseDrawer.Trigger render={trigger} />
      <BaseDrawer.Portal container={container}>
        {backdropClassName && <BaseDrawer.Backdrop className={backdropClassName} />}
        <BaseDrawer.Viewport className={viewportClassName}>
          <BaseDrawer.Popup
            initialFocus={initialFocus}
            finalFocus={finalFocus}
            className={
              "group outline-none [transform:translateY(var(--drawer-swipe-movement-y))] motion-safe:transition-[opacity,transform] motion-safe:duration-(--dur-long) data-swiping:duration-0 data-starting-style:opacity-0 data-starting-style:[transform:translateY(-12px)] data-ending-style:opacity-0 data-ending-style:[transform:translateY(-8px)] " +
              popupClassName
            }
          >
            <BaseDrawer.Title className={titleClassName}>{title}</BaseDrawer.Title>
            {children}
          </BaseDrawer.Popup>
        </BaseDrawer.Viewport>
      </BaseDrawer.Portal>
    </BaseDrawer.Root>
  );
}

export function DrawerClose(props: ComponentProps<typeof BaseDrawer.Close>) {
  return <BaseDrawer.Close {...props} />;
}
