import { Toaster } from "@/components/ui/sonner";
import { BottomNav } from "./BottomNav";
import { Header } from "./Header";
import { SideNav } from "./SideNav";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <div className="flex flex-1 overflow-hidden">
        <SideNav />

        <main
          className="flex-1 overflow-y-auto pb-20 md:pb-0"
          data-ocid="main-content"
        >
          {children}
        </main>
      </div>

      <BottomNav />
      <Toaster richColors position="top-right" />
    </div>
  );
}
