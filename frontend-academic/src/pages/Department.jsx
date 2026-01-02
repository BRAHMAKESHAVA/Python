import { useEffect, useState } from "react";
import { 
  Building2, Plus, Loader2, Trash2, 
  Pencil, X, Check, Search, Filter 
} from "lucide-react";
import api from "../api/api";
import Navbar from "../components/Navbar";

export default function Department() {
  const [name, setName] = useState("");
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");

  useEffect(() => {
    fetchDepartments();
  }, []);

  const fetchDepartments = async () => {
    setFetching(true);
    try {
      const res = await api.get("/departments");
      setList(res.data);
    } catch (err) {
      console.error("Backend offline");
    } finally {
      setFetching(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    try {
      setLoading(true);
      await api.post("/departments", { name });
      setName("");
      await fetchDepartments();
    } catch (e) {
      alert("Error saving department.");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (id) => {
    try {
      setLoading(true);
      await api.put(`/departments/${id}`, { name: editName });
      setEditingId(null);
      await fetchDepartments();
    } catch (e) {
      alert("Update failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this department?")) return;
    try {
      await api.delete(`/departments/${id}`);
      await fetchDepartments();
    } catch (e) {
      alert("Cannot delete department with active courses.");
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <Navbar />

      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* Header Area */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
              <Building2 className="text-indigo-600 w-8 h-8" />
              Department Management
            </h1>
            <p className="text-slate-500 font-medium mt-1">Add, update, or remove academic divisions.</p>
          </div>
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-2xl border border-slate-200 shadow-sm">
             <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
             <span className="text-slate-600 font-bold text-sm">{list.length} Units Active</span>
          </div>
        </div>

        {/* Add Input */}
        <div className="bg-white p-3 rounded-3xl border border-slate-100 shadow-sm mb-8">
          <form onSubmit={handleSave} className="flex gap-3">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                <Plus className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type="text"
                placeholder="New Department Name..."
                value={name}
                required
                onChange={(e) => setName(e.target.value)}
                className="w-full pl-14 pr-4 py-4 bg-slate-50/50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-slate-800 font-semibold transition-all"
              />
            </div>
            <button
              disabled={loading}
              className="bg-slate-900 hover:bg-indigo-600 text-white px-8 py-4 rounded-2xl font-black transition-all active:scale-95 disabled:opacity-70 shadow-lg shadow-slate-200"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Add New Department"}
            </button>
          </form>
        </div>

        {/* Data Table */}
        <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden">
          <div className="px-8 py-5 border-b border-slate-50 flex items-center justify-between bg-slate-50/30">
            <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest">Department Directory</h3>
            <div className="flex gap-4">
               <Search className="w-4 h-4 text-slate-300" />
               <Filter className="w-4 h-4 text-slate-300" />
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {fetching ? (
              <div className="p-20 text-center">
                <Loader2 className="w-10 h-10 animate-spin text-indigo-200 mx-auto mb-4" />
                <p className="text-slate-400 font-bold">Fetching latest records...</p>
              </div>
            ) : list.length === 0 ? (
              <div className="p-20 text-center">
                <p className="text-slate-400 font-medium">No departments found.</p>
              </div>
            ) : (
              list.map((d, index) => (
                <div 
                  key={d.id} 
                  className={`flex items-center justify-between px-8 py-5 transition-all hover:bg-slate-50 group ${editingId === d.id ? 'bg-indigo-50/50' : ''}`}
                >
                  <div className="flex items-center gap-6 flex-1">
                    {/* Display Index instead of Database ID */}
                    <span className="text-xs font-black text-slate-300 w-8">
                        {String(index + 1).padStart(2, '0')}
                    </span>
                    
                    {editingId === d.id ? (
                      <input
                        autoFocus
                        className="flex-1 bg-white border-2 border-indigo-500 rounded-xl px-4 py-2 outline-none font-bold text-slate-800 shadow-sm"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                      />
                    ) : (
                      <span className="text-lg font-bold text-slate-700 tracking-tight group-hover:text-indigo-600 transition-colors">
                        {d.name}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-3 ml-4">
                    {editingId === d.id ? (
                      <>
                        <button onClick={() => handleUpdate(d.id)} className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-xl font-bold text-xs hover:bg-emerald-700 transition-all">
                          <Check className="w-4 h-4" /> Save
                        </button>
                        <button onClick={() => setEditingId(null)} className="p-2 text-slate-400 hover:text-slate-600 rounded-xl">
                          <X className="w-4 h-4" />
                        </button>
                      </>
                    ) : (
                      <>
                        <button onClick={() => { setEditingId(d.id); setEditName(d.name); }} className="flex items-center gap-2 text-slate-400 hover:text-indigo-600 font-bold text-xs px-3 py-2 rounded-xl hover:bg-white transition-all border border-transparent hover:border-indigo-100">
                          <Pencil className="w-4 h-4" /> Edit
                        </button>
                        <button onClick={() => handleDelete(d.id)} className="flex items-center gap-2 text-slate-400 hover:text-rose-600 font-bold text-xs px-3 py-2 rounded-xl hover:bg-white transition-all border border-transparent hover:border-rose-100">
                          <Trash2 className="w-4 h-4" /> Delete
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
          <div className="px-8 py-4 bg-slate-50/50 border-t border-slate-100">
             <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">End of Records</p>
          </div>
        </div>
      </main>
    </div>
  );
}
