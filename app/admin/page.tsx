import { Suspense } from "react";
import { BillZilaAdmin } from "@/components/billzila-admin";

export default function AdminPage() {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-muted-foreground">Loading BillZila Store OS...</div>}>
      <BillZilaAdmin />
    </Suspense>
  );
}
