import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  LayoutDashboard, 
  Building2, 
  BookOpen, 
  Library, 
  PlusCircle, 
  Users, 
  RefreshCw,
  Loader2, // FIX: Added missing Loader2 import
  ChevronRight
} from "lucide-react"; 
import api from "../api/api";
import Navbar from "../components/Navbar";

export default function Dashboard() {
  const navigate = useNavigate();
  const [counts, setCounts] = useState({ depts: 0, courses: 0, subjects: 0, staff: 0 });
  const [departmentDetails, setDepartmentDetails] = useState([]); // Initialize as empty array
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [deptRes, courseRes, subjectRes, staffRes] = await Promise.all([
        api.get("/departments"),
        api.get("/courses"),
        api.get("/subjects"),
        api.get("/staff")
      ]);

      setCounts({
        depts: deptRes.data?.length || 0,
        courses: courseRes.data?.length || 0,
        subjects: subjectRes.data?.length || 0,
        staff: staffRes.data?.length || 0
      });

      // Process details safely with optional chaining
      const detailedData = deptRes.data?.map(dept => {
        const coursesInDept = courseRes.data?.filter(c => c.department?.id === dept.id) || [];
        return {
          ...dept,
          courseCount: coursesInDept.length,
          coursesDetails: coursesInDept.map(course => ({
            ...course,
            subjects: subjectRes.data?.filter(s => s.course?.id === course.id) || []
          }))
        };
      }) || [];

      setDepartmentDetails(detailedData);
    } catch (error) {
      console.error("Dashboard data load failed:", error);
    } finally {
      setLoading(false);
    }
  };

  const stats = [
    { label: "Departments", count: counts.depts, icon: Building2, color: "text-blue-600", bg: "bg-blue-50", route: "/departments" },
    { label: "Courses", count: counts.courses, icon: BookOpen, color: "text-emerald-600", bg: "bg-emerald-50", route: "/courses" },
    { label: "Subjects", count: counts.subjects, icon: Library, color: "text-violet-600", bg: "bg-violet-50", route: "/subjects" },
    { label: "Total Staff", count: counts.staff, icon: Users, color: "text-amber-600", bg: "bg-amber-50", route: "/staffmanagement" },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <Navbar />
      <main className="max-w-7xl mx-auto px-6 py-10">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-black text-slate-900 flex items-center gap-3">
              <LayoutDashboard className="text-indigo-600 w-8 h-8" />
              College Overview
            </h1>
            <p className="text-slate-500 font-medium">Real-time academic and faculty statistics.</p>
          </div>
          <button onClick={loadData} className="p-2 bg-white border rounded-full hover:shadow-md transition-all">
            <RefreshCw className={`w-5 h-5 text-slate-600 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, idx) => (
            <div key={idx} onClick={() => navigate(stat.route)} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:translate-y-[-4px] transition-all cursor-pointer">
              <div className={`${stat.bg} w-12 h-12 rounded-2xl flex items-center justify-center mb-4`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <h3 className="text-slate-500 font-bold text-sm uppercase tracking-wider">{stat.label}</h3>
              <p className="text-4xl font-black text-slate-900 mt-1">{stat.count}</p>
            </div>
          ))}
        </div>

        {/* Breakdown Section */}
        <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-sm">
          <h2 className="text-xl font-black text-slate-800 mb-8">Departmental Breakdown</h2>
          
          {loading ? (
            <div className="py-20 text-center">
              <Loader2 className="w-10 h-10 animate-spin text-indigo-200 mx-auto mb-4" />
              <p className="text-slate-400 font-bold italic tracking-tight">Gathering academic records...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6">
              {departmentDetails?.map(dept => (
                <div key={dept.id} className="group border border-slate-100 rounded-3xl p-6 hover:bg-slate-50/50 transition-all">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-slate-800 flex items-center gap-3">
                       <div className="w-2 h-8 bg-indigo-500 rounded-full"></div>
                       {dept.name}
                    </h3>
                    <span className="bg-indigo-100 text-indigo-700 px-4 py-1 rounded-full text-xs font-black">
                      {dept.courseCount} COURSES
                    </span>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {dept.coursesDetails?.map(course => (
                      <div key={course.id} className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h4 className="font-bold text-slate-800">{course.name}</h4>
                            <p className="text-xs text-slate-400 font-bold">{course.durationYears} Year Program</p>
                          </div>
                          <BookOpen className="w-4 h-4 text-emerald-500" />
                        </div>
                        
                        <div className="flex flex-wrap gap-2">
                           {/* Displaying unique semesters from subjects */}
                           {[...new Set(course.subjects?.map(s => s.semesterNumber))].sort().map(sem => (
                             <div key={sem} className="bg-slate-50 px-3 py-2 rounded-lg border border-slate-100 text-center min-w-[80px]">
                               <p className="text-[10px] font-black text-slate-400 uppercase">Sem {sem}</p>
                               <p className="text-sm font-bold text-slate-700">
                                 {course.subjects?.filter(s => s.semesterNumber === sem).length} Sub
                               </p>
                             </div>
                           ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
