import React, { ReactNode } from "react";
import Sidebar from "./Sidebar";
import HeaderMain from "./Header";
import { useLocation } from "react-router-dom";

interface AdminLayoutProps {
  children: ReactNode;
}

const AdminLayout = ({
  children,
}: AdminLayoutProps) => {
  const location = useLocation();
  const token = localStorage.getItem("token");
  const isLogin = ((location.pathname === "/admin" || location.pathname === "/") && token === null)
  // console.log(location.pathname === "/admin", token);
  
  return (
    <div className="admin-layout">
      {isLogin ? (
        <>
        <main className="admin-content">
            {children}
          </main>
        </>
      ) : (
        <>
        <Sidebar />

        <div className="admin-main">

          <HeaderMain />

          <main className="admin-content">
            {children}
          </main>

        </div>
        </>
      )}

    </div>
  );
};

export default AdminLayout;