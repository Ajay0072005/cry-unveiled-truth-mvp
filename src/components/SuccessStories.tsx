import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { useState } from "react";

const stories = [
  {
    id: 1,
    title: "Ravi's Education Journey",
    name: "Ravi",
    age: 10,
    before: "Ragpicking near the bustling city bus stand for 6 hours daily.",
    after: "Enrolled in Government School, Grade 4.",
    impact: ["Regular attendance (>90%)", "Participating in school sports", "Learning English basics"],
    location: "Mumbai, India",
    image: "https://images.unsplash.com/photo-1541983663620-7716e8aec394?q=80&w=2070&auto=format&fit=crop",
    quote: "I used to sort plastic all day. Now my favorite subject is mathematics."
  },
  {
    id: 2,
    title: "Priya Discovers Coding",
    name: "Priya",
    age: 14,
    before: "Helping parents sort industrial waste in the slums.",
    after: "Attending evening coding classes alongside high school.",
    impact: ["Received merit scholarship", "Building a basic website", "Mentoring younger girls"],
    location: "Delhi, India",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop",
    quote: "I never imagined I would go from sorting waste to writing computer code."
  },
  {
    id: 3,
    title: "Ahmed's Pathway to Skills",
    name: "Ahmed",
    age: 16,
    before: "Collecting scrap metal from construction sites since age 8.",
    after: "Enrolled in vocational polytechnic for electrical work.",
    impact: ["Completed safety certification", "Part-time apprenticeship", "Supporting family ethically"],
    location: "Kolkata, India",
    image: "https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=2070&auto=format&fit=crop",
    quote: "The skills program showed me a way out. Now I'm learning to be an electrician."
  }
];

const SuccessStories = () => {
  const [currentStory, setCurrentStory] = useState(0);

  const nextStory = () => {
    setCurrentStory((prev) => (prev + 1) % stories.length);
  };

  const prevStory = () => {
    setCurrentStory((prev) => (prev - 1 + stories.length) % stories.length);
  };

  const story = stories[currentStory];

  return (
    <section id="stories" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">Success Stories</h2>
          <div className="w-24 h-1 bg-charity-orange mx-auto mb-6"></div>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Real stories of how reporting a child and providing education can transform lives.
          </p>
        </div>

        <div className="max-w-5xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden border border-gray-100">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div 
              className="h-64 lg:h-auto bg-cover bg-center relative"
              style={{ backgroundImage: `url(${story.image})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                <span className="text-white font-bold text-2xl">{story.name} – Age {story.age}</span>
              </div>
            </div>
            <div className="p-8 lg:p-10 flex flex-col justify-center">
              <div className="mb-4">
                <span className="inline-block px-3 py-1 text-xs font-semibold bg-charity-blue/10 text-charity-blue rounded-full">
                  {story.location}
                </span>
              </div>
              <h3 className="text-2xl font-bold mb-4">{story.title}</h3>
              <blockquote className="border-l-4 border-charity-orange pl-4 italic mb-6 text-gray-600">
                "{story.quote}"
              </blockquote>
              
              <div className="bg-gray-50 p-4 rounded-lg mb-6 border border-gray-100">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1">Before</span>
                    <p className="text-sm text-gray-700">{story.before}</p>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                    <ArrowRight className="text-charity-orange hidden sm:block mt-1 flex-shrink-0" />
                    <div>
                      <span className="text-xs font-bold text-charity-teal uppercase tracking-wider block mb-1">After</span>
                      <p className="text-sm text-gray-900 font-medium">{story.after}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <span className="text-sm font-bold text-gray-900 mb-2 block">Key Impact:</span>
                <ul className="space-y-1">
                  {story.impact.map((item, i) => (
                    <li key={i} className="text-sm text-gray-600 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-charity-teal"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              
            </div>
          </div>
        </div>

        <div className="flex justify-center mt-8 gap-4">
          <button 
            onClick={prevStory}
            className="p-2 rounded-full border border-gray-300 hover:bg-gray-100"
            aria-label="Previous story"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-2">
            {stories.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentStory(idx)}
                className={`w-3 h-3 rounded-full ${
                  currentStory === idx ? "bg-charity-orange" : "bg-gray-300"
                }`}
                aria-label={`Go to story ${idx + 1}`}
              />
            ))}
          </div>
          <button 
            onClick={nextStory}
            className="p-2 rounded-full border border-gray-300 hover:bg-gray-100"
            aria-label="Next story"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default SuccessStories;
