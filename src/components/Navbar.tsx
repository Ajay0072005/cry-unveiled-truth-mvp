
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, GraduationCap, LayoutDashboard, Search, Settings } from "lucide-react";
import { Link } from "react-router-dom";

import { useData } from "@/lib/DataContext";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout } = useData();

  return (
    <nav className="bg-white/90 backdrop-blur-sm sticky top-0 z-50 py-4 shadow-sm">
      <div className="container mx-auto flex justify-between items-center px-4 md:px-6">
        <div className="flex items-center">
          <GraduationCap className="h-8 w-8 text-charity-orange mr-2" />
          <span className="text-2xl font-display font-bold text-charity-blue">Rag Picking</span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
          <Link to="/" className="font-medium text-gray-700 hover:text-charity-blue transition-colors">Home</Link>
          <Link to="/dashboard" className="font-medium text-gray-700 hover:text-charity-blue transition-colors flex items-center gap-1">Dashboard</Link>
          <Link to="/tracker" className="font-medium text-gray-700 hover:text-charity-blue transition-colors flex items-center gap-1">Child Tracker</Link>
          <a href="/#get-involved" className="font-medium text-gray-700 hover:text-charity-blue transition-colors">Get Involved</a>
          <a href="/#stories" className="font-medium text-gray-700 hover:text-charity-blue transition-colors">Success Stories</a>
          <Link to="/admin" className="font-medium text-gray-700 hover:text-charity-blue transition-colors flex items-center gap-1 text-sm bg-gray-100 px-2 py-1 rounded">Admin</Link>
        </div>
        
        <div className="hidden md:flex items-center space-x-4">
          <Button className="bg-charity-orange hover:bg-charity-light-orange text-white">Support Us</Button>
          <div className="h-6 border-l border-gray-300 mx-2"></div>
          {user ? (
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-gray-700">Hey, {user.name}</span>
              <Button variant="outline" size="sm" onClick={logout} className="text-gray-600">Logout</Button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Button asChild variant="ghost" size="sm" className="font-medium text-gray-700 hover:text-charity-blue">
                <Link to="/login">Log in</Link>
              </Button>
              <Button asChild size="sm" className="bg-charity-blue hover:bg-charity-dark-blue text-white">
                <Link to="/signup">Sign up</Link>
              </Button>
            </div>
          )}
        </div>

        {/* Mobile Navigation Toggle */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 text-gray-600 hover:text-charity-blue"
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white py-4 px-4 shadow-lg">
          <div className="flex flex-col space-y-4">
            <a 
              href="#" 
              className="font-medium text-gray-700 hover:text-charity-blue transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </a>
            <a 
              href="#mission" 
              className="font-medium text-gray-700 hover:text-charity-blue transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Our Mission
            </a>
            <a 
              href="#impact" 
              className="font-medium text-gray-700 hover:text-charity-blue transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Impact
            </a>
            <a 
              href="#get-involved" 
              className="font-medium text-gray-700 hover:text-charity-blue transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Get Involved
            </a>
            <a 
              href="#stories" 
              className="font-medium text-gray-700 hover:text-charity-blue transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Success Stories
            </a>
            <Button 
              className="bg-charity-orange hover:bg-charity-light-orange text-white w-full"
              onClick={() => setIsMenuOpen(false)}
            >
              Support Us
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
