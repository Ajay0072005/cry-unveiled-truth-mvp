import { useData } from "@/lib/DataContext";

const ImpactStats = () => {
  const { stats } = useData();
  
  return (
    <section id="impact" className="py-20 bg-charity-blue text-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Our Impact</h2>
          <div className="w-24 h-1 bg-charity-orange mx-auto mb-6"></div>
          <p className="text-xl max-w-3xl mx-auto text-white/90">
            Through the generous support of our donors and volunteers, we've made a meaningful difference in the lives of rag-picking students.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-lg">
            <div className="text-5xl font-display font-bold text-charity-light-orange mb-2">{stats.childrenIdentified}</div>
            <p className="text-lg">Children Identified</p>
          </div>
          <div className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-lg">
            <div className="text-5xl font-display font-bold text-charity-light-orange mb-2">{stats.communitiesCovered}</div>
            <p className="text-lg">Communities Covered</p>
          </div>
          <div className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-lg">
            <div className="text-5xl font-display font-bold text-charity-light-orange mb-2">{stats.schoolEnrollments}</div>
            <p className="text-lg">School Enrollments</p>
          </div>
          <div className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-lg">
            <div className="text-5xl font-display font-bold text-charity-light-orange mb-2">{stats.activeVolunteers}</div>
            <p className="text-lg">Active Volunteers</p>
          </div>
        </div>

        <div className="mt-16 text-center">
          <p className="text-lg max-w-2xl mx-auto mb-8">
            We're proud of what we've accomplished together, but there are still many children who need our help. With your support, we can reach even more rag-picking students.
          </p>
          <a 
            href="#" 
            className="inline-block text-charity-blue bg-white py-3 px-6 rounded-md hover:bg-gray-100 transition font-medium"
          >
            View Our Annual Report
          </a>
        </div>
      </div>
    </section>
  );
};

export default ImpactStats;
