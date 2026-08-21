"use client";

import React, { useState } from "react";
import CollapsibleSidebar from "./CollapsibleSidebar";
import DashboardFAB from "./DashboardFAB";

interface DashboardLayoutWrapperProps {
  header: React.ReactNode;
  children: React.ReactNode;
}

export default function DashboardLayoutWrapper({
  header,
  children,
}: DashboardLayoutWrapperProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-[#faf9f5] text-foreground flex flex-col md:flex-row w-full overflow-x-clip relative">
      {/* ================= COLLAPSIBLE HIGH-END SIDEBAR (DESKTOP) ================= */}
      <CollapsibleSidebar onToggleCollapse={(collapsed) => setSidebarCollapsed(collapsed)} />

      {/* ================= MAIN DASHBOARD BODY CONTAINER ================= */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* HEADER AREA */}
        {header}

        {/* MAIN DASHBOARD CONTENT */}
        <div className="flex-1">
          {children}
        </div>
      </div>

      {/* ================= FLOATING ACTION BUTTON (FAB) & QUICK ACCESS MENU ================= */}
      <DashboardFAB />
    </div>
  );
}
