import styled from "@emotion/styled";
import type { ComponentPropsWithoutRef } from "react";
import { spacing, type Theme } from "../../theme";
import { useTheme } from "../../theme/useTheme";

const ToolBarContainer = styled.header<{ theme: Theme }>`
  position: sticky;
  top: 0;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-shrink: 0;
  width: 100%;
  box-sizing: border-box;
  padding: ${spacing.hu.px};
  background-color: ${({ theme }) => theme.colors.foreground};
  color: ${({ theme }) => theme.colors.text.primary};
  border-bottom: 1px solid
    ${({ theme }) =>
    `color-mix(in srgb, ${theme.colors.text.primary} 20%, ${theme.colors.foreground})`};
  box-shadow: 0 3px 8px
    ${({ theme }) =>
    theme.name === "dark" ? "rgba(0, 0, 0, 0.5)" : "rgba(0, 0, 0, 0.15)"};
`;

const Face = styled.img`
  height: ${spacing.u3.px};
  width: auto;
`;

const ToolBar = (props: ComponentPropsWithoutRef<"header">) => {
  const { theme } = useTheme();
  // const navigate = useNavigate();
  // const model: MenuItem[] = [
  //   { label: "Home", command: () => navigate("/") },
  //   {
  //     label: "Explore",
  //     items: [
  //       { label: "Blog", command: () => navigate("/blog") },
  //       { label: "Gallery", command: () => navigate("/gallery") },
  //       { label: "CV", command: () => navigate("/cv") },
  //     ],
  //   },
  //   ...(!authenticated ? [{ label: "Login", command: () => navigate("/login") }] : []),
  // ];

  return (
    <ToolBarContainer {...props} theme={theme}>
      <Face src="/face.svg" alt="" />
      {/* <SlideMenu model={model} label="Open navigation menu" trigger={<Face src="/face.svg" alt="" />} /> */}
      {props.children}
    </ToolBarContainer>
  );
};

export default ToolBar;
