import TopBar from "./components/TopBar";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ServicesSection from "./components/ServicesSection";
import LatestBlog from "./components/LatestBlog";
import LatestVideos from "./components/LatestVideos";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <div className="md:block hidden "><TopBar  /></div>
      <Navbar />
      <main className="flex-1">
        <HeroSection />
<ServicesSection />
        <LatestBlog />
        <LatestVideos />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
