import Link from "next/link";
import { Card } from "@/app/components/card";
export default function Notifications() {
  return (
    <Card>
      <div>Notifications page</div>
      <div>
        <Link href="/complex-dashboard/archived">Archived</Link>
      </div>
    </Card>
  );
}
