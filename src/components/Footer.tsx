import { Heart, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* About */}
          <div>
            <div className="flex items-center mb-4">
              <Heart className="h-6 w-6 text-charity-orange mr-2" />
              <span className="text-xl font-display font-bold">Rag Picking</span>
            </div>
            <p className="text-gray-400 mb-4">
              Empowering underprivileged children through education, healthcare, and protection initiatives around the world.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-charity-orange transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-charity-orange transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-charity-orange transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-charity-orange transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-white transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/dashboard" className="text-gray-400 hover:text-white transition-colors">Impact Dashboard</Link>
              </li>
              <li>
                <Link to="/tracker" className="text-gray-400 hover:text-white transition-colors">Child Tracker</Link>
              </li>
              <li>
                <a href="/#get-involved" className="text-gray-400 hover:text-white transition-colors">Get Involved</a>
              </li>
              <li>
                <a href="/#awareness-resources" className="text-gray-400 hover:text-white transition-colors">Awareness & Resources</a>
              </li>
              <li>
                <Link to="/admin" className="text-gray-400 hover:text-white transition-colors">Admin Portal</Link>
              </li>
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-charity-orange mr-3 mt-0.5" />
                <span className="text-gray-400">123 Hope Street, New York, NY 10001</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 text-charity-orange mr-3" />
                <a href="tel:+12345678900" className="text-gray-400 hover:text-white transition-colors">+1 (234) 567-8900</a>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 text-charity-orange mr-3" />
                <a href="mailto:info@ragpicking.org" className="text-gray-400 hover:text-white transition-colors">info@ragpicking.org</a>
              </li>
            </ul>
          </div>
          
          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Newsletter</h3>
            <p className="text-gray-400 mb-4">
              Subscribe to our newsletter for updates on our work and ways to get involved.
            </p>
            <form className="flex">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="bg-gray-800 text-gray-200 px-4 py-2 rounded-l-md flex-grow focus:outline-none focus:ring-1 focus:ring-charity-orange"
              />
              <button 
                type="submit"
                className="bg-charity-orange hover:bg-charity-light-orange text-white px-4 py-2 rounded-r-md"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          <p className="mb-2">© 2025 Rag Picking. All rights reserved.</p>
          <div className="flex justify-center space-x-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
