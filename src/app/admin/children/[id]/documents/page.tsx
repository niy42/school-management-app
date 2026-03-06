"use client";

import { ChildDetail } from "@/modules/admin/page/Children/child-detail";

interface PageProps {
  params: Promise<{ id: string }>;
}

const ChildDocumentsPage = ({ params }: PageProps) => (
  // <ChildDetail params={Promise.resolve({ ...Promise.resolve(params), tab: "documents" })} />
  <ChildDetail params={params.then(({ id }) => ({ id, tab: "documents" }))} />
);

export default ChildDocumentsPage;
