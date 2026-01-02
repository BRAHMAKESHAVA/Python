import { useEffect, useState } from "react";
import { 
  Library, Plus, Loader2, Trash2, Pencil, 
  X, Check, Search, Filter, BookOpen, Type 
} from "lucide-react";
import api from "../api/api";
import Navbar from "../components/Navbar";

export default function Subject() {
  const [list, setList] = useState([]);
  const [departments, setDepartments] = useState([]); // Added departments state
  const [courses, setCourses] = useState([]);         // All courses from API
  const [filteredCourses, setFilteredCourses] = useState([]); // Courses for selected dept
  const [fetching, setFetching] = useState(true);
  const [loading, setLoading] = useState(false);

  // Selection States
  const [selectedDeptId, setSelectedDeptId] = useState("");
  const [courseId, setCourseId] = useState("");
  const [name, setName] = useState("");
  const [semNo, setSemNo] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    setFetching(true);
    try {
      const [subRes, courseRes, deptRes] = await Promise.all([
        api.get("/subjects"),
        api.get("/courses"),
        api.get("/departments")
      ]);
      setList(subRes.data);
      setCourses(courseRes.data);
      setDepartments(deptRes.data);
    } catch (err) {
      console.error("Backend connection failed");
    } finally {
      setFetching(false);
    }
  };

  // Logic: When Department changes, filter the courses
  const handleDeptChange = (deptId) => {
    setSelectedDeptId(deptId);
    setCourseId(""); // Reset course when department changes
    if (deptId) {
      const filtered = courses.filter(c => c.department?.id === parseInt(deptId));
      setFilteredCourses(filtered);
    } else {
      setFilteredCourses([]);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!courseId || !name || !semNo) return;
    setLoading(true);
    try {
      if (editingId) {
        await api.patch(`/subjects/${editingId}`, { 
          name, 
          semesterNumber: Number(semNo),
          course: { id: courseId }
        });
        setEditingId(null);
      } else {
        await api.post(`/subjects/${courseId}`, {
          name,
          semesterNumber: Number(semNo)
        });
      }
      resetForm();
      await fetchInitialData();
    } catch (e) {
      alert("Error processing request.");
    } finally {
      setLoading(false);
    }
  };

  const handleEditInitiate = (s) => {
    setEditingId(s.id);
    setName(s.name);
    setSemNo(s.semesterNumber);
    
    // Auto-populate Department and filter Courses for editing
    if (s.course?.department?.id) {
      const dId = s.course.department.id.toString();
      setSelectedDeptId(dId);
      const filtered = courses.filter(c => c.department?.id === parseInt(dId));
      setFilteredCourses(filtered);
      setCourseId(s.course.id);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetForm = () => {
    setEditingId(null);
    setName(""); 
    setSemNo(""); 
    setCourseId("");
    setSelectedDeptId("");
    setFilteredCourses([]);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this subject?")) return;
    try {
      await api.delete(`/subjects/${id}`);
      await fetchInitialData();
    } catch (e) {
      alert("Deletion failed.");
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <Navbar />
      <main className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
              <Library className="text-indigo-600 w-8 h-8" />
              Subject Management
            </h1>
            <p className="text-slate-500 font-medium mt-1">Filter by Department and Course to manage subjects.</p>
          </div>
          <div className="bg-white px-4 py-2 rounded-2xl border border-slate-200 shadow-sm">
             <span className="text-slate-600 font-bold text-sm">{list.length} Subjects Linked</span>
          </div>
        </div>

        {/* Input Bar with Dependent Dropdowns */}
        <div className={`bg-white p-6 rounded-3xl border shadow-sm mb-8 transition-all ${editingId ? 'border-amber-400 ring-4 ring-amber-50' : 'border-slate-100'}`}>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Department Dropdown */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-400 uppercase ml-2">Department</label>
                <select 
                  required 
                  value={selectedDeptId} 
                  onChange={(e) => handleDeptChange(e.target.value)}
                  className="w-full px-5 py-3.5 bg-slate-50/50 border border-slate-100 rounded-2xl font-semibold text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500/20"
                >
                  <option value="">Select Department</option>
                  {departments.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                </select>
              </div>

              {/* Course Dropdown (Filtered) */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-400 uppercase ml-2">Course</label>
                <select 
                  required 
                  value={courseId} 
                  onChange={(e) => setCourseId(e.target.value)}
                  disabled={!selectedDeptId}
                  className="w-full px-5 py-3.5 bg-slate-50/50 border border-slate-100 rounded-2xl font-semibold text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:opacity-50"
                >
                  <option value="">Select Course</option>
                  {filteredCourses.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <label className="text-xs font-bold text-slate-400 uppercase ml-2">Subject Name</label>
                <input 
                  placeholder="Enter Subject Name" 
                  value={name} 
                  required 
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-5 py-3.5 bg-slate-50/50 border border-slate-100 rounded-2xl outline-none font-semibold text-slate-800"
                />
              </div>

              <div className="md:w-32">
                <label className="text-xs font-bold text-slate-400 uppercase ml-2 text-center block">Semester</label>
                <input 
                  type="number" 
                  placeholder="Sem" 
                  value={semNo} 
                  required 
                  min="1"
                  onChange={(e) => setSemNo(e.target.value)}
                  className="w-full px-4 py-3.5 bg-slate-50/50 border border-slate-100 rounded-2xl outline-none font-semibold text-center"
                />
              </div>

              <div className="flex items-end gap-2">
                <button 
                  disabled={loading} 
                  className={`${editingId ? 'bg-amber-500' : 'bg-slate-900'} hover:opacity-90 text-white px-8 py-3.5 rounded-2xl font-black transition-all active:scale-95 disabled:opacity-70 flex items-center justify-center shadow-lg`}
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : editingId ? "Update" : "Add Subject"}
                </button>
                {editingId && (
                  <button type="button" onClick={resetForm} className="bg-slate-100 p-3.5 rounded-2xl text-slate-500">
                    <X className="w-6 h-6" />
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>

        {/* Directory Table */}
        <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden">
          <div className="px-8 py-5 border-b border-slate-50 flex items-center justify-between bg-slate-50/30">
            <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest">Subject Directory</h3>
          </div>
          <div className="divide-y divide-slate-100">
            {fetching ? (
              <div className="p-20 text-center">
                <Loader2 className="w-10 h-10 animate-spin text-indigo-200 mx-auto mb-4" />
                <p className="text-slate-400 font-bold">Syncing Syllabus...</p>
              </div>
            ) : list.map((s, index) => (
              <div key={s.id} className="flex items-center justify-between px-8 py-5 hover:bg-slate-50 transition-all">
                <div className="flex items-center gap-6">
                  <span className="text-xs font-black text-slate-300 w-8">{index + 1}</span>
                  <div>
                    <span className="text-lg font-bold text-slate-700">{s.name}</span>
                    <div className="flex gap-3 mt-1">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{s.course?.name}</span>
                      <span className="text-[10px] font-black text-indigo-500 uppercase tracking-widest bg-indigo-50 px-2 rounded-full">Sem {s.semesterNumber}</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleEditInitiate(s)} className="p-2 text-slate-400 hover:text-amber-500 transition-colors"><Pencil size={18}/></button>
                  <button onClick={() => handleDelete(s.id)} className="p-2 text-slate-400 hover:text-rose-500 transition-colors"><Trash2 size={18}/></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
