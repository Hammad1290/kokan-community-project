import TopBar from "@/components/website/layout/TopBar";
import Header from "@/components/website/layout/Header";
import Footer from "@/components/website/layout/Footer";
import MembersDirectory from "@/components/website/MembersDirectory";

export const metadata = {
  title: "Leadership, Admins & Members | Kokan Community Pakistan",
  description:
    "Full directory of the President, Core Admins, participating community representatives, and working members serving Kokan Community Pakistan (KCP).",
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
