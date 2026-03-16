import React from 'react';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useData } from "@/lib/DataContext";
import { Badge } from "@/components/ui/badge";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ChildStatus, RagpickingStatus } from "@/lib/DataContext";
import { toast } from "sonner";

const AdminPanel = () => {
  const { children, stats, updateChildStatus, exportDataToCSV } = useData();

  const handleSchoolStatusChange = (id: string, value: ChildStatus) => {
    updateChildStatus(id, { schoolStatus: value });
    toast.success("Status Updated", { description: "Child's school status has been updated." });
  };

  const handleRagpickingStatusChange = (id: string, value: RagpickingStatus) => {
    updateChildStatus(id, { ragpickingStatus: value });
    toast.success("Status Updated", { description: "Child's ragpicking status has been updated." });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      
      <main className="flex-grow container mx-auto px-4 md:px-6 py-12">
        <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-8 gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-2">Admin Dashboard</h1>
            <p className="text-gray-600 text-lg">Manage reports, update statuses, and export data.</p>
          </div>
          <Button 
            onClick={exportDataToCSV}
            variant="outline" 
            className="flex items-center gap-2 border-charity-blue text-charity-blue hover:bg-charity-blue/10"
          >
            <Download className="h-4 w-4" /> Export CSV Data
          </Button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-200">
            <h3 className="text-gray-500 text-sm font-medium mb-1">Total Reports in System</h3>
            <div className="text-3xl font-bold text-gray-900">{children.length}</div>
          </div>
          <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-200">
            <h3 className="text-gray-500 text-sm font-medium mb-1">Pending Enrollments</h3>
            <div className="text-3xl font-bold text-red-600">
              {children.filter(c => c.schoolStatus === 'Needs Enrollment').length}
            </div>
          </div>
          <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-200">
            <h3 className="text-gray-500 text-sm font-medium mb-1">Successfully Enrolled</h3>
            <div className="text-3xl font-bold text-green-600">
              {children.filter(c => c.schoolStatus === 'Enrolled').length}
            </div>
          </div>
        </div>

        {/* Management Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-4 border-b border-gray-200 bg-gray-100 flex justify-between items-center">
            <h2 className="font-semibold text-gray-800">Recent Child Reports</h2>
            <Badge variant="secondary" className="bg-gray-200 text-gray-700">Protected View</Badge>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-700 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 font-semibold w-1/5">Child Details</th>
                  <th className="px-6 py-3 font-semibold w-64">Ragpicking Status</th>
                  <th className="px-6 py-3 font-semibold w-64">School Status</th>
                  <th className="px-6 py-3 font-semibold">Notes & Context</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {children.length > 0 ? (
                  children.map((child) => (
                    <tr key={child.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-medium text-gray-900">{child.name || 'Unknown'} <span className="text-gray-500 font-normal">({child.age})</span></div>
                        <div className="text-gray-500 text-xs mt-1">{child.location} • {new Date(child.dateReported).toLocaleDateString()}</div>
                      </td>
                      <td className="px-6 py-4">
                        <Select 
                          value={child.ragpickingStatus} 
                          onValueChange={(val: RagpickingStatus) => handleRagpickingStatusChange(child.id, val)}
                        >
                          <SelectTrigger className={`w-full h-8 text-xs ${child.ragpickingStatus === 'Active' ? 'border-orange-200 text-orange-800 bg-orange-50' : 'border-blue-200 text-blue-800 bg-blue-50'}`}>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Active">Active</SelectItem>
                            <SelectItem value="Former">Former</SelectItem>
                          </SelectContent>
                        </Select>
                      </td>
                      <td className="px-6 py-4">
                        <Select 
                          value={child.schoolStatus} 
                          onValueChange={(val: ChildStatus) => handleSchoolStatusChange(child.id, val)}
                        >
                          <SelectTrigger className={`w-full h-8 text-xs ${
                            child.schoolStatus === 'Enrolled' ? 'border-green-200 text-green-800 bg-green-50' : 
                            child.schoolStatus === 'Needs Enrollment' ? 'border-red-200 text-red-800 bg-red-50' : 
                            'border-yellow-200 text-yellow-800 bg-yellow-50'
                          }`}>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Needs Enrollment">Needs Enrollment</SelectItem>
                            <SelectItem value="Enrolled">Enrolled</SelectItem>
                            <SelectItem value="Needs Support">Needs Support</SelectItem>
                          </SelectContent>
                        </Select>
                      </td>
                      <td className="px-6 py-4 text-gray-600 text-xs truncate max-w-[200px]" title={child.notes}>
                        {child.notes || 'No notes provided'}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                      No reports available.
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

export default AdminPanel;
