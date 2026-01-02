import React, { useState, useEffect } from 'react';
import api from "../api/api";
import Navbar from "../components/Navbar";
import { 
    User, Building2, BookText, Hash, CheckCircle2, 
    Loader2, Trash2, Edit, X, CheckCircle, AlertCircle 
} from 'lucide-react';

const FacultySubjectAssignment = () => {
    const [staffList, setStaffList] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [allCourses, setAllCourses] = useState([]); 
    const [filteredCourses, setFilteredCourses] = useState([]); 
    const [workloads, setWorkloads] = useState([]);
    const [loading, setLoading] = useState(false);
    
    // Alert State
    const [message, setMessage] = useState({ type: '', text: '' });

    // Selection States
    const [selectedStaffId, setSelectedStaffId] = useState('');
    const [selectedDeptId, setSelectedDeptId] = useState('');
    const [selectedCourse, setSelectedCourse] = useState(null);
    const [selectedSemNumber, setSelectedSemNumber] = useState('');
    const [selectedSemData, setSelectedSemData] = useState(null);
    const [selectedSubjectId, setSelectedSubjectId] = useState('');
    const [editId, setEditId] = useState(null);

    useEffect(() => {
        initLoad();
    }, []);

    const showMsg = (type, text) => {
        setMessage({ type, text });
        setTimeout(() => setMessage({ type: '', text: '' }), 4000);
    };

    const initLoad = async () => {
        try {
            const [staffRes, deptRes, courseRes, workloadRes] = await Promise.all([
                api.get('/staff'),
                api.get('/departments'),
                api.get('/courses'),
                api.get('/faculty-workloads')
            ]);
            setStaffList(staffRes.data);
            setDepartments(deptRes.data);
            setAllCourses(courseRes.data);
            setWorkloads(workloadRes.data);
        } catch (err) {
            showMsg("error", "Could not fetch data from server");
        }
    };

    const handleDeptChange = (deptId, keepExisting = false) => {
        setSelectedDeptId(deptId);
        if (!keepExisting) {
            setSelectedCourse(null);
            setSelectedSemData(null);
            setSelectedSubjectId('');
        }
        if (deptId) {
            const filtered = allCourses.filter(c => c.department?.id === parseInt(deptId));
            setFilteredCourses(filtered);
        } else {
            setFilteredCourses([]);
        }
    };

    const handleSemesterChange = async (semNum, courseIdArg, keepSubject = false) => {
        const sem = parseInt(semNum);
        setSelectedSemNumber(sem);
        const targetCourseId = courseIdArg || selectedCourse?.id;

        if (!sem || !targetCourseId) {
            setSelectedSemData(null);
            if (!keepSubject) setSelectedSubjectId('');
            return;
        }

        try {
            const res = await api.get(`/subjects/course/${targetCourseId}/semester/${sem}`);
            setSelectedSemData(res.data);
            if (!keepSubject) setSelectedSubjectId('');
        } catch (err) {
            setSelectedSemData([]);
        }
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const params = { 
                staffId: selectedStaffId,
                departmentId: selectedDeptId,
                courseId: selectedCourse.id,
                subjectId: selectedSubjectId
            };
            const body = { semesterNumber: selectedSemNumber };

            if (editId) {
                await api.patch(`/faculty-workloads/${editId}`, body, { params });
                showMsg("success", "Workload updated successfully");
            } else {
                await api.post(`/faculty-workloads`, body, { params });
                showMsg("success", "Workload assigned successfully");
            }
            resetForm();
            initLoad();
        } catch (err) {
            showMsg("error", "Operation failed. Check server connection.");
        } finally { 
            setLoading(false); 
        }
    };

    const handleEdit = async (w) => {
        setEditId(w.id);
        setSelectedStaffId(w.staff?.id || '');
        handleDeptChange(w.department?.id, true);
        setSelectedCourse(w.course);
        await handleSemesterChange(w.semesterNumber, w.course?.id, true);
        setSelectedSubjectId(w.subject?.id || '');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = async (id) => {
        if (window.confirm("Remove this assignment?")) {
            try {
                await api.delete(`/faculty-workloads/${id}`);
                showMsg("success", "Assignment removed");
                initLoad();
            } catch (err) {
                showMsg("error", "Failed to delete");
            }
        }
    };

    const resetForm = () => {
        setEditId(null);
        setSelectedStaffId('');
        setSelectedDeptId('');
        setSelectedCourse(null);
        setFilteredCourses([]);
        setSelectedSemNumber('');
        setSelectedSemData(null);
        setSelectedSubjectId('');
    };

    return (
        <div className="min-h-screen bg-[#f8fafc]">
            <Navbar />
            <div className="p-6 max-w-6xl mx-auto font-sans">
                
                {/* HEADER & ALERT MESSAGES */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                    <h1 className="text-3xl font-extrabold text-slate-800">Academic Workloads</h1>
                    {message.text && (
                        <div className={`flex items-center px-4 py-2 rounded-md border shadow-sm animate-in fade-in slide-in-from-top-2 ${
                            message.type === 'success' ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-rose-50 border-rose-200 text-rose-700'
                        }`}>
                            {message.type === 'success' ? <CheckCircle size={18} className="mr-2"/> : <AlertCircle size={18} className="mr-2"/>}
                            <span className="font-semibold">{message.text}</span>
                        </div>
                    )}
                </div>

                {/* ASSIGNMENT FORM */}
                <div className={`bg-white rounded-2xl shadow-md border transition-all duration-300 p-8 mb-10 ${editId ? 'border-amber-400 ring-4 ring-amber-50' : 'border-slate-100'}`}>
                    <h2 className="text-lg font-bold text-slate-700 mb-6 flex items-center gap-2">
                        {editId ? <Edit className="text-amber-500" size={20}/> : <BookText className="text-blue-600" size={20}/>}
                        {editId ? "Modify Faculty Assignment" : "Assign New Workload"}
                    </h2>

                    <form onSubmit={handleSave} className="space-y-6">
                        {/* Row 1: Staff Selection */}
                        <div className="flex flex-col gap-2">
                            <label className="text-xs font-bold text-slate-500 uppercase ml-1">Select Faculty Member</label>
                            <select 
                                className="w-full p-3.5 border border-slate-200 rounded-xl bg-slate-50 focus:ring-2 focus:ring-blue-500 outline-none font-semibold transition-all"
                                value={selectedStaffId} onChange={(e) => setSelectedStaffId(e.target.value)} required
                            >
                                <option value="">Choose Staff...</option>
                                {staffList.map(s => <option key={s.id} value={s.id}>{s.name} — {s.designation}</option>)}
                            </select>
                        </div>

                        {/* Row 2: Dept & Course */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="flex flex-col gap-2">
                                <label className="text-xs font-bold text-slate-500 uppercase ml-1">Department</label>
                                <select className="w-full p-3.5 border border-slate-200 rounded-xl bg-slate-50 outline-none font-semibold focus:ring-2 focus:ring-blue-500"
                                    value={selectedDeptId} onChange={(e) => handleDeptChange(e.target.value)} required
                                >
                                    <option value="">Select Department...</option>
                                    {departments.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                                </select>
                            </div>

                            <div className="flex flex-col gap-2">
                                <label className="text-xs font-bold text-slate-500 uppercase ml-1">Course</label>
                                <select className="w-full p-3.5 border border-slate-200 rounded-xl bg-slate-50 outline-none font-semibold disabled:opacity-50 focus:ring-2 focus:ring-blue-500"
                                    disabled={!selectedDeptId} value={selectedCourse?.id || ""}
                                    onChange={(e) => {
                                        const course = filteredCourses.find(c => c.id === parseInt(e.target.value));
                                        setSelectedCourse(course);
                                        setSelectedSemData(null);
                                        setSelectedSubjectId("");
                                    }} required
                                >
                                    <option value="">Select Course...</option>
                                    {filteredCourses.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                                </select>
                            </div>
                        </div>

                        {/* Row 3: Sem & Subject */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="flex flex-col gap-2">
                                <label className="text-xs font-bold text-slate-500 uppercase ml-1">Semester Number</label>
                                <select className="w-full p-3.5 border border-slate-200 rounded-xl bg-slate-50 outline-none font-semibold disabled:opacity-50 focus:ring-2 focus:ring-blue-500"
                                    disabled={!selectedCourse} value={selectedSemNumber} onChange={(e) => handleSemesterChange(e.target.value)} required
                                >
                                    <option value="">Select Semester...</option>
                                    {Array.from({length: selectedCourse?.totalSemesters || 0}, (_, i) => (
                                        <option key={i+1} value={i+1}>Semester {i+1}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="flex flex-col gap-2">
                                <label className="text-xs font-bold text-slate-500 uppercase ml-1">Subject</label>
                                <select className="w-full p-3.5 border border-slate-200 rounded-xl bg-slate-50 outline-none font-semibold disabled:opacity-50 focus:ring-2 focus:ring-blue-500"
                                    disabled={!selectedSemData} value={selectedSubjectId} onChange={(e) => setSelectedSubjectId(e.target.value)} required
                                >
                                    <option value="">Choose Subject...</option>
                                    {selectedSemData?.map(sub => <option key={sub.id} value={sub.id}>{sub.name}</option>)}
                                </select>
                            </div>
                        </div>

                        {/* Form Actions */}
                        <div className="flex items-center space-x-3 pt-2">
                            <button type="submit" disabled={loading || !selectedSubjectId}
                                className={`px-10 py-3 rounded-xl font-bold text-white shadow-lg transition-transform active:scale-95 flex items-center gap-2 ${
                                    editId ? 'bg-amber-500 hover:bg-amber-600' : 'bg-blue-600 hover:bg-blue-700'
                                }`}>
                                {loading ? <Loader2 className="animate-spin" size={20} /> : <CheckCircle2 size={20} />}
                                {editId ? "Update Allocation" : "Finalize Allocation"}
                            </button>
                            {editId && (
                                <button type="button" onClick={resetForm}
                                    className="px-6 py-3 bg-slate-200 text-slate-600 rounded-xl hover:bg-slate-300 font-bold transition-colors">
                                    Cancel
                                </button>
                            )}
                        </div>
                    </form>
                </div>

                {/* DATA TABLE SECTION */}
                <div className="overflow-hidden bg-white rounded-2xl shadow-lg border border-slate-100">
                    <div className="bg-slate-50 px-6 py-4 border-b border-slate-100">
                        <h3 className="font-bold text-slate-700 text-sm uppercase tracking-wider">Active Workload Directory</h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-slate-50/50 text-slate-500 text-[11px] uppercase tracking-widest border-b border-slate-100">
                                <tr>
                                    <th className="px-6 py-4 font-bold">Faculty Member</th>
                                    <th className="px-6 py-4 font-bold">Course / Department</th>
                                    <th className="px-6 py-4 font-bold">Semester</th>
                                    <th className="px-6 py-4 font-bold text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 text-sm">
                                {workloads.map(w => (
                                    <tr key={w.id} className="hover:bg-slate-50/50 transition-colors">
                                        <td className="px-6 py-5">
                                            <div className="font-bold text-slate-800">{w.staff?.name}</div>
                                            <div className="text-[11px] text-slate-400 font-medium">{w.staff?.designation}</div>
                                        </td>
                                        <td className="px-6 py-5">
                                            <div className="font-bold text-slate-700">{w.subject?.name}</div>
                                            <div className="text-[11px] text-blue-600 font-bold uppercase tracking-tighter">
                                                {w.course?.name} — {w.department?.name}
                                            </div>
                                        </td>
                                        <td className="px-6 py-5 font-bold text-slate-600">
                                            <span className="px-2 py-1 bg-slate-100 rounded text-xs">Sem {w.semesterNumber}</span>
                                        </td>
                                        <td className="px-6 py-5">
                                            <div className="flex justify-center space-x-4">
                                                <button onClick={() => handleEdit(w)} className="text-slate-400 hover:text-amber-500 transition-colors">
                                                    <Edit size={19}/>
                                                </button>
                                                <button onClick={() => handleDelete(w.id)} className="text-slate-400 hover:text-rose-500 transition-colors">
                                                    <Trash2 size={19}/>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {workloads.length === 0 && (
                        <div className="py-20 text-center text-slate-400 font-medium italic">
                            No workload assignments registered yet.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default FacultySubjectAssignment;
