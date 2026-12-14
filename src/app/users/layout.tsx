import type { ReactNode } from "react";

interface DashboardLayoutProps {
  children: ReactNode;
  settings?: ReactNode;
  users?: ReactNode;
  products?: ReactNode;
}

export default function DashboardLayout({
  children,
  settings,
  users,
  products,
}: DashboardLayoutProps) {
  return (
    <div>
      <div>{children}</div>
      {settings && <div>{settings}</div>}
      {users && <div>{users}</div>}
      {products && <div>{products}</div>}
    </div>
  );
}
