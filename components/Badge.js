export default function Badge({ children, soft = false }) {
  return <span className={soft ? "badge badgeSoft" : "badge"}>{children}</span>;
}
