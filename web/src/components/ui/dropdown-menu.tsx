import * as React from "react";
import { Menu as MenuPrimitive } from "@base-ui/react/menu";

import { Icon, type IconName } from "@/components/Icon";
import { cn } from "@/lib/utils";

// Design: design/system/components/Menu.md. A 240px raised panel of 32px rows.
// Hover and keyboard highlight share one fill; destructive items go last, in danger.

function DropdownMenu({ ...props }: MenuPrimitive.Root.Props) {
  return <MenuPrimitive.Root data-slot="dropdown-menu" {...props} />;
}

function DropdownMenuPortal({ ...props }: MenuPrimitive.Portal.Props) {
  return <MenuPrimitive.Portal data-slot="dropdown-menu-portal" {...props} />;
}

function DropdownMenuTrigger({ ...props }: MenuPrimitive.Trigger.Props) {
  return <MenuPrimitive.Trigger data-slot="dropdown-menu-trigger" {...props} />;
}

function DropdownMenuContent({
  align = "start",
  alignOffset = 0,
  side = "bottom",
  sideOffset = 4,
  className,
  ...props
}: MenuPrimitive.Popup.Props &
  Pick<
    MenuPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset"
  >) {
  return (
    <MenuPrimitive.Portal>
      <MenuPrimitive.Positioner
        className="isolate z-50 outline-none"
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
      >
        <MenuPrimitive.Popup
          data-slot="dropdown-menu-content"
          className={cn(
            "z-50 box-border max-h-(--available-height) w-60 origin-(--transform-origin) overflow-x-hidden overflow-y-auto outline-none",
            "rounded-allod-md border border-border bg-popover p-1 text-popover-foreground shadow-allod-md",
            // Opens with a fade and a 4px rise; closes the same way on the exit curve.
            "duration-(--allod-duration-base) ease-(--allod-ease-standard)",
            "data-open:animate-in data-open:fade-in-0 data-open:slide-in-from-bottom-1",
            "data-closed:animate-out data-closed:overflow-hidden data-closed:fade-out-0 data-closed:slide-out-to-bottom-1 data-closed:ease-(--allod-ease-exit)",
            "motion-reduce:animate-none",
            className,
          )}
          {...props}
        />
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  );
}

function DropdownMenuGroup({ ...props }: MenuPrimitive.Group.Props) {
  return <MenuPrimitive.Group data-slot="dropdown-menu-group" {...props} />;
}

/** A small group heading, such as "Priority". */
function DropdownMenuLabel({
  className,
  inset,
  ...props
}: MenuPrimitive.GroupLabel.Props & {
  inset?: boolean;
}) {
  return (
    <MenuPrimitive.GroupLabel
      data-slot="dropdown-menu-label"
      data-inset={inset}
      className={cn(
        "px-2 pt-1.5 pb-0.5 text-allod-caption text-muted-foreground data-inset:pl-9",
        className,
      )}
      {...props}
    />
  );
}

// Shared by every kind of item. The item's own 18px icon is muted unless the item is
// destructive; icons nested deeper, such as priority flags, keep their colour.
const itemClasses = cn(
  "relative flex h-(--allod-size-control) cursor-pointer items-center gap-2.5 rounded-allod-sm px-2 text-allod-small text-popover-foreground outline-hidden select-none",
  "data-highlighted:bg-accent data-highlighted:text-accent-foreground",
  "data-inset:pl-9 data-disabled:pointer-events-none data-disabled:opacity-50",
  "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&>svg]:text-muted-foreground",
);

function DropdownMenuItem({
  className,
  inset,
  variant = "default",
  icon,
  children,
  ...props
}: MenuPrimitive.Item.Props & {
  inset?: boolean;
  variant?: "default" | "destructive";
  /** Leading 18px icon. */
  icon?: IconName;
}) {
  return (
    <MenuPrimitive.Item
      data-slot="dropdown-menu-item"
      data-inset={inset}
      data-variant={variant}
      className={cn(
        "group/dropdown-menu-item",
        itemClasses,
        "data-[variant=destructive]:text-destructive data-[variant=destructive]:data-highlighted:text-destructive data-[variant=destructive]:[&>svg]:text-destructive",
        className,
      )}
      {...props}
    >
      {icon && <Icon name={icon} size={18} />}
      {children}
    </MenuPrimitive.Item>
  );
}

function DropdownMenuSub({ ...props }: MenuPrimitive.SubmenuRoot.Props) {
  return <MenuPrimitive.SubmenuRoot data-slot="dropdown-menu-sub" {...props} />;
}

function DropdownMenuSubTrigger({
  className,
  inset,
  icon,
  children,
  ...props
}: MenuPrimitive.SubmenuTrigger.Props & {
  inset?: boolean;
  icon?: IconName;
}) {
  return (
    <MenuPrimitive.SubmenuTrigger
      data-slot="dropdown-menu-sub-trigger"
      data-inset={inset}
      className={cn(itemClasses, "data-popup-open:bg-accent", className)}
      {...props}
    >
      {icon && <Icon name={icon} size={18} />}
      {children}
      <Icon name="chevronRight" size={16} className="ml-auto" />
    </MenuPrimitive.SubmenuTrigger>
  );
}

function DropdownMenuSubContent({
  align = "start",
  alignOffset = -5,
  side = "right",
  sideOffset = 0,
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuContent>) {
  return (
    <DropdownMenuContent
      data-slot="dropdown-menu-sub-content"
      className={cn("w-auto min-w-40", className)}
      align={align}
      alignOffset={alignOffset}
      side={side}
      sideOffset={sideOffset}
      {...props}
    />
  );
}

function DropdownMenuCheckboxItem({
  className,
  children,
  checked,
  inset,
  ...props
}: MenuPrimitive.CheckboxItem.Props & {
  inset?: boolean;
}) {
  return (
    <MenuPrimitive.CheckboxItem
      data-slot="dropdown-menu-checkbox-item"
      data-inset={inset}
      className={cn(itemClasses, "pr-8", className)}
      checked={checked}
      {...props}
    >
      <span
        className="pointer-events-none absolute right-2 flex items-center justify-center"
        data-slot="dropdown-menu-checkbox-item-indicator"
      >
        <MenuPrimitive.CheckboxItemIndicator>
          <Icon name="check" size={16} />
        </MenuPrimitive.CheckboxItemIndicator>
      </span>
      {children}
    </MenuPrimitive.CheckboxItem>
  );
}

function DropdownMenuRadioGroup({ ...props }: MenuPrimitive.RadioGroup.Props) {
  return (
    <MenuPrimitive.RadioGroup
      data-slot="dropdown-menu-radio-group"
      {...props}
    />
  );
}

function DropdownMenuRadioItem({
  className,
  children,
  inset,
  ...props
}: MenuPrimitive.RadioItem.Props & {
  inset?: boolean;
}) {
  return (
    <MenuPrimitive.RadioItem
      data-slot="dropdown-menu-radio-item"
      data-inset={inset}
      className={cn(itemClasses, "pr-8", className)}
      {...props}
    >
      <span
        className="pointer-events-none absolute right-2 flex items-center justify-center"
        data-slot="dropdown-menu-radio-item-indicator"
      >
        <MenuPrimitive.RadioItemIndicator>
          <Icon name="check" size={16} />
        </MenuPrimitive.RadioItemIndicator>
      </span>
      {children}
    </MenuPrimitive.RadioItem>
  );
}

function DropdownMenuSeparator({
  className,
  ...props
}: MenuPrimitive.Separator.Props) {
  return (
    <MenuPrimitive.Separator
      data-slot="dropdown-menu-separator"
      className={cn("my-1 h-px bg-border", className)}
      {...props}
    />
  );
}

/** A keyboard hint at the end of an item, such as "E" or "⌫". */
function DropdownMenuShortcut({
  className,
  ...props
}: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="dropdown-menu-shortcut"
      className={cn(
        "ml-auto rounded-allod-xs border border-border bg-muted px-[5px] font-(family-name:--allod-font-mono) text-allod-kbd text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

/** The item list from design/system/components/index.d.ts: "-" separates groups. */
type MenuItem =
  | "-"
  | { heading: string }
  | { custom: React.ReactNode }
  | {
      label: string;
      icon?: IconName;
      shortcut?: string;
      danger?: boolean;
      disabled?: boolean;
      onClick?: () => void;
    };

/**
 * Renders a MenuItem list inside a DropdownMenuContent. Each run between "-" becomes a
 * group, so a heading labels its own group for screen readers.
 */
function DropdownMenuItems({ items }: { items: MenuItem[] }) {
  const groups: Exclude<MenuItem, "-">[][] = [[]];
  for (const item of items) {
    if (item === "-") groups.push([]);
    else groups[groups.length - 1].push(item);
  }

  return groups.map((group, g) => (
    <React.Fragment key={g}>
      {g > 0 && <DropdownMenuSeparator />}
      <DropdownMenuGroup>
        {group.map((item, i) => {
          if ("heading" in item)
            return (
              <DropdownMenuLabel key={i}>{item.heading}</DropdownMenuLabel>
            );
          if ("custom" in item)
            return <React.Fragment key={i}>{item.custom}</React.Fragment>;
          return (
            <DropdownMenuItem
              key={i}
              icon={item.icon}
              variant={item.danger ? "destructive" : "default"}
              disabled={item.disabled}
              onClick={item.onClick}
            >
              {item.label}
              {item.shortcut && (
                <DropdownMenuShortcut>{item.shortcut}</DropdownMenuShortcut>
              )}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuGroup>
    </React.Fragment>
  ));
}

export {
  DropdownMenu,
  DropdownMenuPortal,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuItems,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
};
export type { MenuItem };
