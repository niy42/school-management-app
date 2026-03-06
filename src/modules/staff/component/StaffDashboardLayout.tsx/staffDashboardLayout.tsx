import { Header } from "@/modules/shared/component/Header";
import { Sidebar } from "@/components/Sidebar";
import { useUser } from "@/utils/hooks/useUser";
import { FC, ReactNode } from "react";

interface StaffDashboardLayoutProps {
  children: ReactNode;
}

export const StaffDashboardLayout: FC<StaffDashboardLayoutProps> = ({ children }) => {
  const { role } = useUser();
  return (
    <div className="flex h-screen">
      <Sidebar role={role} />
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header role={role} />
        <main
          className="flex-1 bg-dashboard-bg overflow-y-auto hide-scrollbar"
          style={{ overscrollBehaviorX: "none", WebkitOverflowScrolling: "auto" }}
        >
          {children}
        </main>
      </div>
    </div>
  );
};
