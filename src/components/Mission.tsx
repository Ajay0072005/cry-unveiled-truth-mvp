
import { BookOpen, GraduationCap, Pencil } from "lucide-react";

const Mission = () => {
  return (
    <section id="mission" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">Our Mission</h2>
          <div className="w-24 h-1 bg-charity-orange mx-auto mb-6"></div>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            We are dedicated to empowering rag-picking students through education, breaking the cycle of poverty, and creating pathways to dignified livelihoods.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-lg shadow-md border border-gray-100 transition-transform hover:translate-y-[-5px]">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-charity-blue/10 mb-6">
              <BookOpen className="w-8 h-8 text-charity-blue" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Basic Education</h3>
            <p className="text-gray-600">
              We provide access to basic literacy and numeracy skills, ensuring that children who work as rag-pickers can learn to read, write, and do basic mathematics.
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md border border-gray-100 transition-transform hover:translate-y-[-5px]">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-charity-orange/10 mb-6">
              <GraduationCap className="w-8 h-8 text-charity-orange" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">School Integration</h3>
            <p className="text-gray-600">
              We help rag-picking students transition into formal education systems, providing uniforms, books, and ongoing support to ensure they stay in school.
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md border border-gray-100 transition-transform hover:translate-y-[-5px]">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-charity-teal/10 mb-6">
              <Pencil className="w-8 h-8 text-charity-teal" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Skill Development</h3>
            <p className="text-gray-600">
              We offer vocational training for older students, teaching practical skills that can lead to better employment opportunities and break the cycle of waste picking.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Mission;
