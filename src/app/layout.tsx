import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Container from "@/components/layout/Container";
import "./globals.css";
import { Inter, Manrope } from "next/font/google";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata = {
  title: "Urban Canvas Project",
  description: "Documenting street art through photography and storytelling.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${manrope.variable}`}>
        <div className="flex min-h-screen flex-col">
          <body className={`${inter.variable} ${manrope.variable}`}>
            <div className="flex min-h-screen flex-col">
              <Header />

              <main className="flex-1">
                <Container>{children}</Container>
              </main>

              <Footer />
            </div>
          </body>
        </div>
      </body>
    </html>
  );
}
