import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign In | VaxInsight",
  description: "Sign in to access your VaxInsight dashboard",
};

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
