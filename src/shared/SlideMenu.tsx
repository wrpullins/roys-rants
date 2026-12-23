import styled from "@emotion/styled";
import { useId, useRef, useState, type ReactNode } from "react";
import { SlideMenu as PrimeSlideMenu } from "primereact/slidemenu";
import type { MenuItem } from "primereact/menuitem";
import { useTheme } from "../theme/useTheme";
import type { Theme } from "../theme";

const MenuContainer = styled.div<{ theme: Theme }>`
  position: relative;
  flex-shrink: 0;

  .p-slidemenu {
    background: ${({ theme }) => theme.colors.foreground};
    color: ${({ theme }) => theme.colors.text.primary};
    border: 1px solid ${({ theme }) => theme.colors.text.muted};
    border-radius: 0.5rem;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
    font-family: ${({ theme }) => theme.typography.body.font};
    overflow: hidden;
  }

  .p-menuitem-link, .p-slidemenu-backward {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 0.75rem;
    color: inherit;
    cursor: pointer;
    text-decoration: none;
  }

  .p-menuitem-link:hover, .p-menuitem-link:focus-visible,
  .p-slidemenu-backward:hover {
    background: ${({ theme }) => theme.colors.background};
  }

  .p-submenu-icon { margin-left: auto; }
`;

const Trigger = styled.button<{ theme: Theme }>`
  display: flex;
  align-items: center;
  padding: 0;
  border: 0;
  border-radius: 0.25rem;
  background: transparent;
  cursor: pointer;

  &:focus-visible { outline: 2px solid ${({ theme }) => theme.colors.text.secondary}; }
`;

type SlideMenuProps = {
  model: MenuItem[];
  trigger: ReactNode;
  label: string;
  menuWidth?: number;
  viewportHeight?: number;
};

/** Popup menu with a customizable trigger and animated nested items. */
const SlideMenu = ({ model, trigger, label, menuWidth = 200, viewportHeight = 150 }: SlideMenuProps) => {
  const menu = useRef<PrimeSlideMenu>(null);
  const [open, setOpen] = useState(false);
  const id = useId();
  const { theme } = useTheme();

  return (
    <MenuContainer theme={theme}>
      <Trigger
        theme={theme}
        type="button"
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={id}
        onClick={(event) => menu.current?.toggle(event)}
      >
        {trigger}
      </Trigger>
      <PrimeSlideMenu
        id={id}
        ref={menu}
        model={model}
        popup
        appendTo="self"
        menuWidth={menuWidth}
        viewportHeight={viewportHeight}
        onShow={() => setOpen(true)}
        onHide={() => setOpen(false)}
      />
    </MenuContainer>
  );
};

export default SlideMenu;
