"use client";

import { StaffHome } from "@/modules/staff/page/StaffHome/staffHome";
import { useUser } from "@/utils/hooks/useUser";

export default function Dashboard() {
  const { role, session } = useUser();

  return (
    <>
      {/* <div className="fixed top-2 right-96 !text-xs bg-white p-2 shadow rounded">
        Logged in as {session?.user?.email} ({role})
      </div> */}

      <StaffHome role={role} />
    </>
  );
}
