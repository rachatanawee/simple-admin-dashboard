// components/layout/sidebar.tsx
import { Button } from "@/components/ui/button";
import { Home, Settings, Package } from "lucide-react";
import Link from "next/link";

interface SidebarProps {
  isOpen: boolean;
}

export function Sidebar({ isOpen }: SidebarProps) {
  return (
    <aside className={`fixed left-0 top-0 h-screen w-64 flex-col border-r bg-background p-4 transition-transform ${isOpen ? 'flex' : 'hidden'}`}>
      <h2 className="mb-4 text-lg font-semibold">Admin Panel</h2>
      <nav className="flex flex-col gap-2">
        <Link href="/dashboard">
          <Button variant="ghost" className="w-full justify-start">
            <Home className="mr-2 h-4 w-4" />
            Dashboard
          </Button>
        </Link>
        <Link href="/products">
          <Button variant="ghost" className="w-full justify-start">
            <Package className="mr-2 h-4 w-4" />
            Products
          </Button>
        </Link>
        <Link href="/settings">
          <Button variant="ghost" className="w-full justify-start">
            <Settings className="mr-2 h-4 w-4" />
            Settings
          </Button>
        </Link>
      </nav>
    </aside>
  );
}