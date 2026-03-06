"use client";

import { ChildDetail } from "@/modules/admin/page/Children/child-detail";

interface PageProps {
  params: Promise<{ id: string }>;
}

const ChildParentPage = ({ params }: PageProps) => (
  // <ChildDetail params={Promise.resolve({ ...Promise.resolve(params), tab: "parent" })} />
  <ChildDetail params={params.then(({ id }) => ({ id, tab: "parent" }))} />
);

export default ChildParentPage;
