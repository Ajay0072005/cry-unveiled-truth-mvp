
import { Button } from "@/components/ui/button";
import { GraduationCap, BookOpen, Users } from "lucide-react";
import SponsorForm from "./SponsorForm";
import VolunteerForm from "./VolunteerForm";
import SchoolDriveForm from "./SchoolDriveForm";

const GetInvolved = () => {
  return (
    <section id="get-involved" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">Get Involved</h2>
          <div className="w-24 h-1 bg-charity-orange mx-auto mb-6"></div>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            There are many ways you can support our mission to educate rag-picking students and help break the cycle of poverty.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Donate */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="bg-charity-blue p-6 flex items-center justify-center">
              <BookOpen className="w-16 h-16 text-white" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold mb-3">Sponsor a Student</h3>
              <p className="text-gray-600 mb-6">
                Your monthly contribution can provide a rag-picking student with education, books, supplies, and a pathway to a better future.
              </p>
              <SponsorForm>
                <Button className="w-full bg-charity-orange hover:bg-charity-light-orange text-white">
                  Sponsor Now
                </Button>
              </SponsorForm>
            </div>
          </div>

          {/* Volunteer */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="bg-charity-teal p-6 flex items-center justify-center">
              <GraduationCap className="w-16 h-16 text-white" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold mb-3">Volunteer as a Teacher</h3>
              <p className="text-gray-600 mb-6">
                Share your knowledge and skills by volunteering as a teacher in our learning centers, helping students build foundational skills.
              </p>
              <VolunteerForm>
                <Button variant="outline" className="w-full border-charity-teal text-charity-teal hover:bg-charity-teal/10">
                  Become a Volunteer
                </Button>
              </VolunteerForm>
            </div>
          </div>

          {/* Fundraise */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="bg-charity-orange p-6 flex items-center justify-center">
              <Users className="w-16 h-16 text-white" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold mb-3">Start a School Drive</h3>
              <p className="text-gray-600 mb-6">
                Collect books, stationery, and educational materials for our learning centers. Engage your community to support education access.
              </p>
              <SchoolDriveForm>
                <Button variant="outline" className="w-full border-charity-orange text-charity-orange hover:bg-charity-orange/10">
                  Start a Drive
                </Button>
              </SchoolDriveForm>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-4">
            Have questions about how to get involved?
          </p>
          <a 
            href="#" 
            className="text-charity-blue font-medium hover:underline"
          >
            Contact our team today
          </a>
        </div>
      </div>
    </section>
  );
};

export default GetInvolved;
