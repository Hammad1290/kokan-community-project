import "./website.css";
import MotionProvider from "@/components/website/MotionProvider";

export const metadata = {
  title: "Kokan Community Pakistan",
  description: "United for welfare, education, healthcare and heritage.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        />
      </head>
      <body className="antialiased selection:bg-brand-royal selection:text-white legacy-page">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
