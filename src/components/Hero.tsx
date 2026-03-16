import { Button } from "@/components/ui/button";
import ReportChildForm from "./ReportChildForm";

const Hero = () => {
  return (
    <div className="relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0" 
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1606242403117-4832b560eb7d?q=80&w=2071&auto=format&fit=crop')", 
          filter: "brightness(40%)" 
        }}
      />
      
      <div className="container mx-auto px-4 md:px-6 py-24 md:py-32 relative z-10">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white leading-tight mb-6">
            Education is the Key to <span className="text-charity-light-orange">Breaking the Cycle</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl">
            Join our mission to provide education, dignity, and opportunity to rag-picking students, helping them build a better future.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-4">
            <ReportChildForm>
              <Button className="bg-red-600 hover:bg-red-700 text-white text-lg py-6 px-8 font-bold border-2 border-red-600 shadow-lg">
                🚨 Report a Child
              </Button>
            </ReportChildForm>
            <Button asChild variant="default" className="bg-charity-teal hover:bg-charity-teal/90 text-white text-lg py-6 px-8 border-2 border-charity-teal">
              <a href="#get-involved">Volunteer Now</a>
            </Button>
            <Button asChild variant="outline" className="bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white/20 text-lg py-6 px-8">
              <a href="#get-involved">Support Education</a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
