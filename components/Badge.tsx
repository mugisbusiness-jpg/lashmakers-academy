import type { ReactNode } from "react";

export default function Badge({
  children,
  soft = false,
}: {
  children: ReactNode;
  soft?: boolean;
}) {
  return <span className={soft ? "badge badgeSoft" : "badge"}>{children}</span>;
}
