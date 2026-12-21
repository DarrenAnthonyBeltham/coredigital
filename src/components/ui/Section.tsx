import { ReactNode } from "react";
import Container from "./Container";

interface SectionProps {
  children: ReactNode;
  id?: string;
  className?: string;
  container?: boolean;
}

export default function Section({
  children,
  id,
  className = "",
  container = true,
}: SectionProps) {
  return (
    <section id={id} className={`section ${className}`.trim()}>
      {container ? <Container>{children}</Container> : children}
    </section>
  );
}
