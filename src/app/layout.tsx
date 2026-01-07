import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "La Caleta Sur",
  description: "Proyecto social La Caleta Sur",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="appBody">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
