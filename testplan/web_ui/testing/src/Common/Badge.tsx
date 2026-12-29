import type { ComponentProps } from "react";

const badgeStyle = {
  display: "inline-block",
  padding: "0.35em 0.65em",
  fontSize: "0.75em",
  fontWeight: 700,
  lineHeight: 1,
  color: "white",
  textAlign: "center",
  whiteSpace: "nowrap",
} as const;

/**
 * Small coloured label, hidden when empty.
 */
const Badge = ({
  pill,
  style,
  children,
  ...props
}: ComponentProps<"span"> & { pill?: boolean }) =>
  children ? (
    <span
      {...props}
      style={{
        ...badgeStyle,
        borderRadius: pill ? "50rem" : "0.375rem",
        ...style,
      }}
    >
      {children}
    </span>
  ) : null;

export default Badge;
