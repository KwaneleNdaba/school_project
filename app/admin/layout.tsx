import AdminLayout from "@/components/auth/admin/AdminLayout";
import { Suspense } from "react";
export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense>
      <AdminLayout><div className="w-full">{children}</div></AdminLayout>
    </Suspense>
  );
}