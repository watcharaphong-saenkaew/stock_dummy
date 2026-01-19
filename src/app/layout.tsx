import "./globals.css";
import localFont from "next/font/local";
import Navbar from "@/shared/component/navbar";
import Providers from "./providers";

const googleSans = localFont({
  src: [
    {
      path: "../../public/fonts/Google_Sans/static/GoogleSans-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/Google_Sans/static/GoogleSans-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/Google_Sans/static/GoogleSans-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-google-sans",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html className={googleSans.variable} lang="en">
      <body className="bg-[#F5F8FD]">
        <Providers>{children} </Providers>
      </body>
    </html>
  );
}
