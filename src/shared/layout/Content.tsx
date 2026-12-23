import styled from "@emotion/styled";
import type { PropsWithChildren } from "react";
import { spacing } from "../../theme";

type ContentProps = PropsWithChildren;

const Content = styled.div<ContentProps>`
  display: flex;
  flex-direction: column;
    padding: ${spacing.u.px};
`;

export default Content;
