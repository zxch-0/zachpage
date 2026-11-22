import { redirect } from "next/navigation";
import { getSession } from "@/src/lib/auth";
import { getContent } from "@/src/lib/db";
import Studio from "@/components/admin/Studio";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Studio — édition du site",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const { isOwner, user } = getSession();
  if (!isOwner) redirect("/login");

  const initial = await getContent();

  return <Studio initial={initial} user={user} />;
}
