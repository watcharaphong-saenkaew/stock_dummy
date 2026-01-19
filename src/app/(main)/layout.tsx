import Navbar from "@/shared/component/navbar";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
 return(
  
    <div>
      {/* <Navbar /> */}
        {children}
    </div>
 );
}