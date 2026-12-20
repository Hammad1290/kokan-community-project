import "./dashboard.css";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "@fontsource/poppins/800.css";
import { Providers } from "@/components/dashboard/providers";

export const metadata = {
  title: "Community Welfare & Discount Card Portal",
  description: "Official community membership and discount card verification portal",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        suppressHydrationWarning
        className="min-h-screen antialiased selection:bg-[#2563EB]/20 selection:text-[#1D4ED8]"
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
