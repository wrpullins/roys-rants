import styled from "@emotion/styled";
import type { FC, ReactNode } from "react";
import { spacing, useTheme, type Theme } from "../../theme";

export type FieldProps = {
  label: ReactNode;
  htmlFor?: string;
  error?: string | null;
  children: ReactNode;
};

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.hu.px};
`;

const Label = styled.label<{ theme: Theme }>`
  color: ${({ theme }) => theme.colors.text.primary};
  font-family: ${({ theme }) => theme.typography.body.font};
  font-size: 0.875rem;
  font-weight: 600;
`;

const ErrorMessage = styled.div<{ theme: Theme }>`
  color: ${({ theme }) => theme.colors.error200};
  font-family: ${({ theme }) => theme.typography.body.font};
  font-size: 0.875rem;
`;

export const Field: FC<FieldProps> = ({ label, htmlFor, error, children }) => {
  const { theme } = useTheme();

  return (
    <Container>
      <Label htmlFor={htmlFor} theme={theme}>{label}</Label>
      {children}
      {error && <ErrorMessage id={htmlFor ? `${htmlFor}-error` : undefined} theme={theme}>{error}</ErrorMessage>}
    </Container>
  );
};
