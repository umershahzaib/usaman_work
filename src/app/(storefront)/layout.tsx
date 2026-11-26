import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { QuickViewModal } from "@/components/products/QuickViewModal";

export default function StorefrontLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <main id="main">{children}</main>
      <Footer />
      <CartDrawer />
      <QuickViewModal />
    </>
  );
}
