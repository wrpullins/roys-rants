import styled from "@emotion/styled";
import { Editor as PrimeReactEditor, type EditorProps } from "primereact/editor";
import type { FC } from "react";
import { useTheme } from "../../theme/useTheme";
import type { Theme } from "../../theme";

export type TextEditorProps = Omit<EditorProps, "value" | "onChange" | "onTextChange"> & {
  value?: string | null;
  onTextChange?: (value: string | null, event: Parameters<NonNullable<EditorProps["onTextChange"]>>[0]) => void;
};

const formats = ["header", "font", "bold", "italic", "underline", "color", "background", "list", "align", "link", "code-block"];

const toolbar = (
  <>
    <span className="ql-formats">
      <select className="ql-header" defaultValue="0" aria-label="Heading">
        <option value="1">Heading</option><option value="2">Subheading</option><option value="0">Normal</option>
      </select>
      <select className="ql-font" aria-label="Font"><option value="" /><option value="serif" /><option value="monospace" /></select>
    </span>
    <span className="ql-formats">
      <button type="button" className="ql-bold" aria-label="Bold" /><button type="button" className="ql-italic" aria-label="Italic" /><button type="button" className="ql-underline" aria-label="Underline" />
    </span>
    <span className="ql-formats"><select className="ql-color" aria-label="Text color" /><select className="ql-background" aria-label="Background color" /></span>
    <span className="ql-formats">
      <button type="button" className="ql-list" value="ordered" aria-label="Ordered list" /><button type="button" className="ql-list" value="bullet" aria-label="Unordered list" />
      <select className="ql-align" aria-label="Alignment"><option value="" /><option value="center" /><option value="right" /><option value="justify" /></select>
    </span>
    <span className="ql-formats"><button type="button" className="ql-link" aria-label="Insert link" /><button type="button" className="ql-code-block" aria-label="Insert code block" /><button type="button" className="ql-clean" aria-label="Remove styles" /></span>
  </>
);

const StyledEditor = styled(PrimeReactEditor, {
  shouldForwardProp: (prop) => prop !== "appTheme",
}) <{ appTheme: Theme }>`
  width: 100%;
  color: ${({ appTheme }) => appTheme.colors.text.primary};

  .ql-toolbar,
  .ql-container {
    border-color: ${({ appTheme }) => appTheme.colors.shade400};
    background: ${({ appTheme }) => appTheme.colors.foreground};
  }

  .ql-toolbar {
    border-radius: 0.4rem 0.4rem 0 0;
  }

  .ql-snow .ql-stroke { stroke: ${({ appTheme }) => appTheme.colors.text.primary}; }
  .ql-snow .ql-fill { fill: ${({ appTheme }) => appTheme.colors.text.primary}; }
  .ql-snow .ql-picker { color: ${({ appTheme }) => appTheme.colors.text.primary}; }
  .ql-snow .ql-picker-options, .ql-snow .ql-tooltip {
    background: ${({ appTheme }) => appTheme.colors.foreground};
    color: ${({ appTheme }) => appTheme.colors.text.primary};
    border-color: ${({ appTheme }) => appTheme.colors.shade400};
  }
  .ql-snow .ql-tooltip input {
    background: ${({ appTheme }) => appTheme.colors.background};
    color: ${({ appTheme }) => appTheme.colors.text.primary};
  }
  .ql-snow button:hover .ql-stroke, .ql-snow button.ql-active .ql-stroke,
  .ql-snow .ql-picker-label:hover .ql-stroke, .ql-snow .ql-picker-label.ql-active .ql-stroke {
    stroke: ${({ appTheme }) => appTheme.colors.primary300};
  }
  .ql-snow button:hover .ql-fill, .ql-snow button.ql-active .ql-fill {
    fill: ${({ appTheme }) => appTheme.colors.primary300};
  }
  .ql-snow .ql-picker-label:hover, .ql-snow .ql-picker-item:hover,
  .ql-snow .ql-picker-item.ql-selected { color: ${({ appTheme }) => appTheme.colors.primary300}; }

  .ql-container {
    border-radius: 0 0 0.4rem 0.4rem;
  }

  .ql-editor {
    min-height: 12rem;
    font-family: ${({ appTheme }) => appTheme.typography.body.font};
    font-size: 0.875rem;
  }

  .ql-editor.ql-blank::before {
    color: ${({ appTheme }) => appTheme.colors.text.muted};
  }

  &:focus-within .ql-container {
    border-color: ${({ appTheme }) => appTheme.colors.primary300};
    box-shadow: 0 0 0 2px ${({ appTheme }) => `${appTheme.colors.primary300}33`};
  }

  &.p-invalid .ql-toolbar,
  &.p-invalid .ql-container,
  &[aria-invalid="true"] .ql-toolbar,
  &[aria-invalid="true"] .ql-container {
    border-color: ${({ appTheme }) => appTheme.colors.error200};
  }

  &.p-invalid:focus-within .ql-container,
  &[aria-invalid="true"]:focus-within .ql-container {
    box-shadow: 0 0 0 2px ${({ appTheme }) => `${appTheme.colors.error200}66`};
  }
`;

export const TextEditor: FC<TextEditorProps> = ({ onTextChange, value, ...props }) => {
  const { theme } = useTheme();
  return <StyledEditor {...props} value={value ?? undefined} onTextChange={(event) => onTextChange?.(event.htmlValue || null, event)} formats={(props.formats ?? formats).filter((format) => format !== "image")} headerTemplate={toolbar} appTheme={theme} />;
};

