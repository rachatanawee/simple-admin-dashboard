// app/(admin)/dashboard/page.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// ติดตั้ง card: bunx shadcn-ui@latest add card

export default function DashboardPage() {
  return (
    <div>
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Total Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">$120,450.00</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>New Users</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">+1,234</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}