import React, { ReactNode } from "react";
import Sidebar from "./Sidebar";
import HeaderMain from "./Header";

interface AdminLayoutProps {
  children: ReactNode;
}

const AdminLayout = ({
  children,
}: AdminLayoutProps) => {
  return (
    <div className="admin-layout">

      <Sidebar />

      <div className="admin-main">

        <HeaderMain />

        <main className="admin-content">
          {children}
        </main>

      </div>

    </div>
  );
};

export default AdminLayout;