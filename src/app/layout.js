import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "../../component/Header";
import Footer from "../../component/Footer";


export const metadata = {
  title: "Geomelody website",
  description: "Geomelody website description",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
    >
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com"></link>
<link href="https://fonts.googleapis.com/css2?family=Anton&family=Nunito:ital,wght@0,200..1000;1,200..1000&display=swap" rel="stylesheet"></link>
      </head>
      <body className="min-h-full">
        <Header />
        {children}
        <Footer />
        </body>
    </html>
  );
}
