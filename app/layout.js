import "./globals.css";
import Header from "./_components/section/Header";
import Footer from "./_components/section/Footer";
import { Roboto_Slab } from "next/font/google";
import Head from "next/head";

const font_Roboto_Slab = Roboto_Slab({
  subsets: ["latin"],
  weight: ["100", "300", "400", "700", "900"],
});

export const metadata = {
  title: "Fourbit | Where Creativity Meets Code.",
  description:
    "At Fourbit, we blend creativity and code to craft cutting-edge software solutions. Empowering businesses with innovative technology, our team turns ideas into reality. Experience working with the top tech minders while watching your imagination take into shape.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <Head>
        {/* HTML Meta Tags */}
        <title>Fourbit | Where Creativity Meets Code.</title>
        <meta
          name="description"
          content="At Fourbit, we blend creativity and code to craft cutting-edge software solutions. Empowering businesses with innovative technology, our team turns ideas into reality. Experience working with the top tech minders while watching your imagination take into shape."
        />

        {/* Facebook Meta Tags */}
        <meta property="og:url" content="https://fourbitit.com" />
        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="Fourbit | Where Creativity Meets Code."
        />
        <meta
          property="og:description"
          content="At Fourbit, we blend creativity and code to craft cutting-edge software solutions. Empowering businesses with innovative technology, our team turns ideas into reality. Experience working with the top tech minders while watching your imagination take into shape."
        />
        <meta
          property="og:image"
          content="https://i.ibb.co/XsY4GJ4/fourbit-io-sized.png"
        />

        {/* Twitter Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta property="twitter:domain" content="fourbitit.com" />
        <meta property="twitter:url" content="https://fourbitit.com" />
        <meta
          name="twitter:title"
          content="Fourbit | Where Creativity Meets Code."
        />
        <meta
          name="twitter:description"
          content="At Fourbit, we blend creativity and code to craft cutting-edge software solutions. Empowering businesses with innovative technology, our team turns ideas into reality. Experience working with the top tech minders while watching your imagination take into shape."
        />
        <meta
          name="twitter:image"
          content="https://i.ibb.co/XsY4GJ4/fourbit-io-sized.png"
        />
        <link rel="icon" href="/icons_purple.png" sizes="any" />
      </Head>
      <body
        className={`${font_Roboto_Slab.className} relative bg-backgroundPrimary text-white`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
