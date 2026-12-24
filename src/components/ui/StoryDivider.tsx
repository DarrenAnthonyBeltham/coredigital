import styles from "./StoryDivider.module.css";

interface StoryDividerProps {
  dark?: boolean;
  /** @deprecated legacy transition props ignored */
  variant?: string;
  /** @deprecated */
  from?: string;
  /** @deprecated */
  to?: string;
  /** @deprecated */
  glow?: string;
  /** @deprecated */
  flip?: boolean;
}

export default function StoryDivider({
  dark,
  from = "",
  to = "",
}: StoryDividerProps) {
  const isDark =
    dark ??
    (from.startsWith("#0") || from.startsWith("#1") || to.startsWith("#0") || to.startsWith("#1"));

  return (
    <div
      className={`${styles.rule} ${isDark ? styles.ruleDark : styles.ruleLight}`.trim()}
      aria-hidden="true"
    />
  );
}
