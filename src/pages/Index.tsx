import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Mission from "@/components/Mission";
import ImpactStats from "@/components/ImpactStats";
import GetInvolved from "@/components/GetInvolved";
import SuccessStories from "@/components/SuccessStories";
import AwarenessResources from "@/components/AwarenessResources";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Mission />
        <ImpactStats />
        <GetInvolved />
        <SuccessStories />
        <AwarenessResources />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
