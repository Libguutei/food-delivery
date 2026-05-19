import Image from "next/image";
import Nav from "./components/Nav";
import ReNav from "./components/ReNav";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Nav />
      <ReNav />
      <Footer />
    </div>
  );
}
