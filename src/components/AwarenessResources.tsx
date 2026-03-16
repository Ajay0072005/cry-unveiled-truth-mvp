import { BookOpen, AlertTriangle, ShieldCheck } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const AwarenessResources = () => {
  return (
    <section id="awareness-resources" className="py-20 bg-gray-50 border-t border-gray-100">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">Awareness & Resources</h2>
          <div className="w-24 h-1 bg-charity-teal mx-auto mb-6"></div>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Understanding the realities of child labor and the rights every child has to education and protection.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200">
            <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mb-6">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-gray-900">What is Child Labor?</h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              Child labor refers to the exploitation of children through any form of work that deprives them of their childhood, interferes with their ability to attend regular school, and is mentally, physically, socially or morally harmful.
            </p>
            <p className="text-sm text-gray-500 italic">
              Ragpicking is considered one of the worst forms of child labor due to extreme health and safety risks.
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200">
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mb-6">
              <BookOpen className="w-6 h-6 text-charity-blue" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-gray-900">Why Education Matters</h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              Education is the single most powerful tool for breaking the cycle of poverty. For a child engaged in ragpicking, school provides not just learning, but safety, regular meals, and a pathway to a dignified livelihood.
            </p>
            <p className="text-sm text-gray-500 italic">
              Each additional year of schooling can increase a person's future earnings by 10%.
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200">
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mb-6">
              <ShieldCheck className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-gray-900">Child Rights</h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              The UN Convention on the Rights of the Child recognizes the right of the child to be protected from economic exploitation and from performing any work that is likely to be hazardous or to interfere with the child's education.
            </p>
            <p className="text-sm text-gray-500 italic">
              Reporting a child in need is the first step toward securing their basic human rights.
            </p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-2xl font-bold mb-6 text-gray-900 border-b pb-4">Government Schemes & Support (India)</h3>
          
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-lg font-semibold hover:text-charity-teal transition-colors">
                Right to Education (RTE) Act
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed">
                The RTE Act makes education a fundamental right of every child between the ages of 6 and 14 and specifies minimum norms in elementary schools. It requires all private schools to reserve 25% of seats to children from disadvantaged groups.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger className="text-lg font-semibold hover:text-charity-teal transition-colors">
                Sarva Shiksha Abhiyan (SSA)
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed">
                A flagship programme for universalization of elementary education. It aims to provide early childhood care and education, and includes special interventions for children from marginalized communities, including those rescued from child labor.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger className="text-lg font-semibold hover:text-charity-teal transition-colors">
                Mid-Day Meal Scheme
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed">
                Provides free lunches on working days for children in primary and upper primary classes in government classrooms. This acts as a massive incentive for parents from low-income groups to send their children (especially girls) to school rather than to work.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger className="text-lg font-semibold hover:text-charity-teal transition-colors">
                National Child Labour Project (NCLP) Scheme
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed">
                Seeks to adopt a sequential approach with a focus on rehabilitation of children working in hazardous occupations. Rescued children are enrolled in Special Training Centres where they are provided with bridge education, vocational training, and mid-day meals before mainstreaming them into formal education systems.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default AwarenessResources;
