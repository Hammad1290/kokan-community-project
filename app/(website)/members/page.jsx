import TopBar from "@/components/website/layout/TopBar";
import Header from "@/components/website/layout/Header";
import Footer from "@/components/website/layout/Footer";
import MembersDirectory from "@/components/website/MembersDirectory";

export const metadata = {
  title: "Owner, Admins & Members | Kokan Community Pakistan",
  description:
    "Full directory of the Owner, Core Admins, and Working Members serving Kokan Community Pakistan under Kokan Help Foundation.",
};

export default function Page() {
  return (
    <>
      <TopBar />
      <Header />
      <main>
        <MembersDirectory />
      </main>
      <Footer />
    </>
  );
}
