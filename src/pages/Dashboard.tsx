import React from 'react';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useData } from "@/lib/DataContext";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend } from 'recharts';

const COLORS = ['#1E6CB3', '#F39C12', '#1ABC9C', '#E74C3C', '#9B59B6'];

const Dashboard = () => {
  const { children, stats } = useData();

  // Prepare data for ragpicking status chart
  const ragpickingData = [
    { name: 'Active', value: children.filter(c => c.ragpickingStatus === 'Active').length },
    { name: 'Former', value: children.filter(c => c.ragpickingStatus === 'Former').length },
  ];

  // Prepare data for school status chart
  const schoolData = [
    { name: 'Enrolled', value: children.filter(c => c.schoolStatus === 'Enrolled').length },
    { name: 'Needs Enrollment', value: children.filter(c => c.schoolStatus === 'Needs Enrollment').length },
    { name: 'Needs Support', value: children.filter(c => c.schoolStatus === 'Needs Support').length },
  ];

  // Prepare data for location bar chart
  const locationCounts = children.reduce((acc, child) => {
    acc[child.location] = (acc[child.location] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  const locationData = Object.entries(locationCounts)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 5); // Top 5 locations

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      
      <main className="flex-grow container mx-auto px-4 md:px-6 py-12">
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-2">Impact Dashboard</h1>
          <p className="text-gray-600 text-lg">Real-time metrics on our mission to educate and empower.</p>
        </div>

        {/* Live Counters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 border-l-4 border-l-charity-blue">
            <h3 className="text-gray-500 text-sm font-medium uppercase tracking-wider mb-1">Children Identified</h3>
            <div className="text-4xl font-display font-bold text-gray-900">{stats.childrenIdentified}</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 border-l-4 border-l-charity-orange">
            <h3 className="text-gray-500 text-sm font-medium uppercase tracking-wider mb-1">School Enrollments</h3>
            <div className="text-4xl font-display font-bold text-gray-900">{stats.schoolEnrollments}</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 border-l-4 border-l-charity-teal">
            <h3 className="text-gray-500 text-sm font-medium uppercase tracking-wider mb-1">Active Volunteers</h3>
            <div className="text-4xl font-display font-bold text-gray-900">{stats.activeVolunteers}</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 border-l-4 border-l-purple-500">
            <h3 className="text-gray-500 text-sm font-medium uppercase tracking-wider mb-1">Communities Covered</h3>
            <div className="text-4xl font-display font-bold text-gray-900">{stats.communitiesCovered}</div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Chart 1: Ragpicking Status */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Ragpicking vs Non-ragpicking</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={ragpickingData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    fill="#8884d8"
                    paddingAngle={5}
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {ragpickingData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <RechartsTooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 2: School Enrollment Status */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-6">School Enrollment Status</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={schoolData}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {schoolData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[(index + 2) % COLORS.length]} />
                    ))}
                  </Pie>
                  <RechartsTooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Chart 3: Top Locations */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Children by Area (Top 5)</h3>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={locationData}
                margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <RechartsTooltip 
                  cursor={{ fill: 'rgba(0,0,0,0.05)' }} 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="value" fill="#1ABC9C" radius={[4, 4, 0, 0]} name="Number of Children" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Dashboard;
