"use client";

import { ChildDetail } from "@/modules/admin/page/Children/child-detail";

interface PageProps {
  params: Promise<{ id: string }>;
}

const ChildProfilePage = ({ params }: PageProps) => (
  // <ChildDetail params={Promise.resolve({ ...Promise.resolve(params), tab: "profile" })} />
  <ChildDetail params={params.then(({ id }) => ({ id, tab: "profile" }))} />
);

export default ChildProfilePage;
