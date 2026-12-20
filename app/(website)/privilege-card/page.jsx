import TopBar from "@/components/website/layout/TopBar";
import Header from "@/components/website/layout/Header";
import Footer from "@/components/website/layout/Footer";
import PrivilegeCardForm from "@/components/website/PrivilegeCardForm";

export const metadata = {
  title: "Privilege Card | Kokan Community Pakistan",
  description:
    "Kokan Community Pakistan — united for welfare, education, healthcare and heritage.",
};

export default function Page() {
  return (
    <>
      <TopBar />
      <Header />
      <PrivilegeCardForm />
      <Footer />
    </>
  );
}
