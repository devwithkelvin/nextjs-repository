import Link from "next/link";
import { Card } from "@/app/components/card";
export default function ArchivedNotifications() {
  return (
    <Card>
      <div>Notifications page</div>
      <div>
        <Link href="/complex-dashboard">default</Link>
      </div>
    </Card>
  );
}
