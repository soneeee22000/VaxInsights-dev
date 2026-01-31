import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard | VaxInsight",
  description: "VaxInsight Real-World Evidence Platform Dashboard",
};

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
