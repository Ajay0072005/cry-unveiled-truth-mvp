import React, { useState } from 'react';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useData } from "@/lib/DataContext";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search } from "lucide-react";
import ReportChildForm from "@/components/ReportChildForm";
import { Button } from "@/components/ui/button";

const ChildTracker = () => {
  const { children } = useData();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredChildren = children.filter(child => 
    child.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    child.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Enrolled': return "bg-green-100 text-green-800 border-green-200";
      case 'Needs Enrollment': return "bg-red-100 text-red-800 border-red-200";
      case 'Needs Support': return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case 'Active': return "bg-orange-100 text-orange-800 border-orange-200";
      case 'Former': return "bg-blue-100 text-blue-800 border-blue-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      
      <main className="flex-grow container mx-auto px-4 md:px-6 py-12">
        <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-8 gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-2">Child Identification Tracker</h1>
            <p className="text-gray-600 text-lg">Central database of reported children and their educational status.</p>
          </div>
          <ReportChildForm>
            <Button className="bg-red-600 hover:bg-red-700 text-white">🚨 Report a Child</Button>
          </ReportChildForm>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-4 border-b border-gray-200 bg-gray-50 flex items-center">
            <div className="relative w-full max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search by name or location..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="ml-4 text-sm text-gray-500">
              Showing {filteredChildren.length} of {children.length} records
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-700 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 font-semibold">Name</th>
                  <th className="px-6 py-3 font-semibold">Age</th>
                  <th className="px-6 py-3 font-semibold">Location</th>
                  <th className="px-6 py-3 font-semibold">Ragpicking Status</th>
                  <th className="px-6 py-3 font-semibold">School Status</th>
                  <th className="px-6 py-3 font-semibold">Date Reported</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredChildren.length > 0 ? (
                  filteredChildren.map((child) => (
                    <tr key={child.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 font-medium text-gray-900">{child.name || 'Unknown'}</td>
                      <td className="px-6 py-4 text-gray-600">{child.age}</td>
                      <td className="px-6 py-4 text-gray-600">{child.location}</td>
                      <td className="px-6 py-4">
                        <Badge variant="outline" className={getStatusColor(child.ragpickingStatus)}>
                          {child.ragpickingStatus}
                        </Badge>
                      </td>
                      <td className="px-6 py-4">
                        <Badge variant="outline" className={getStatusColor(child.schoolStatus)}>
                          {child.schoolStatus}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-gray-500">
                        {new Date(child.dateReported).toLocaleDateString()}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                      No matching records found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default ChildTracker;
