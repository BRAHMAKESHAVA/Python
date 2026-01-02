import React, { useState, useEffect } from 'react';
// Import your custom axios instance here
import api from "../api/api";
import Navbar from "../components/Navbar";

import { UserPlus, Edit, Trash2, X, CheckCircle, AlertCircle } from 'lucide-react';

const StaffManagement = () => {
    const [staffList, setStaffList] = useState([]);
    const [formData, setFormData] = useState({ name: '', email: '', designation: '' });
    const [editId, setEditId] = useState(null);
    const [message, setMessage] = useState({ type: '', text: '' });

    useEffect(() => {
        fetchStaff();
    }, []);

    const fetchStaff = async () => {
        try {
            // Note: baseURL is already /api, so we just use /staff
            const res = await api.get('/staff');
            setStaffList(res.data);
        } catch (err) {
            showMsg("error", "Could not fetch staff list");
        }
    };

    const showMsg = (type, text) => {
        setMessage({ type, text });
        setTimeout(() => setMessage({ type: '', text: '' }), 4000);
    };

    const handleSave = async (e) => {
        e.preventDefault();
        try {
            if (editId) {
                await api.put(`/staff/${editId}`, formData);
                showMsg("success", "Staff updated successfully");
            } else {
                await api.post('/staff', formData);
                showMsg("success", "Staff added successfully");
            }
            setFormData({ name: '', email: '', designation: '' });
            setEditId(null);
            fetchStaff();
        } catch (err) {
            showMsg("error", "Operation failed. Check server connection.");
        }
    };

    const handleEdit = (staff) => {
        setEditId(staff.id);
        setFormData({ name: staff.name, email: staff.email, designation: staff.designation });
    };

    const handleDelete = async (id) => {
        if (window.confirm("Delete this staff member?")) {
            try {
                await api.delete(`/staff/${id}`);
                showMsg("success", "Staff removed");
                fetchStaff();
            } catch (err) {
                showMsg("error", "Failed to delete");
            }
        }
    };

    return (
            <div className="min-h-screen bg-[#f8fafc]">
                   <Navbar />
        <div className="p-6 max-w-5xl mx-auto font-sans">
            {/* Header and Alert */}
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-extrabold text-slate-800">Staff Directory</h1>
                {message.text && (
                    <div className={`flex items-center px-4 py-2 rounded-md border ${
                        message.type === 'success' ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-rose-50 border-rose-200 text-rose-700'
                    }`}>
                        {message.type === 'success' ? <CheckCircle size={18} className="mr-2"/> : <AlertCircle size={18} className="mr-2"/>}
                        {message.text}
                    </div>
                )}
            </div>

            {/* Form Section */}
            <div className="bg-white p-6 rounded-xl shadow-md border border-slate-100 mb-10">
                <h2 className="text-lg font-semibold text-slate-700 mb-4 flex items-center">
                    {editId ? <Edit className="mr-2 text-amber-500"/> : <UserPlus className="mr-2 text-blue-600"/>}
                    {editId ? "Modify Staff Record" : "Add New Staff"}
                </h2>
                <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <input 
                        className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                        placeholder="Name" 
                        value={formData.name} 
                        onChange={(e) => setFormData({...formData, name: e.target.value})} 
                        required 
                    />
                    <input 
                        className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                        placeholder="Email" 
                        type="email" 
                        value={formData.email} 
                        onChange={(e) => setFormData({...formData, email: e.target.value})} 
                        required 
                    />
                    <input 
                        className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                        placeholder="Designation" 
                        value={formData.designation} 
                        onChange={(e) => setFormData({...formData, designation: e.target.value})} 
                    />
                    <div className="md:col-span-3 flex items-center space-x-3 mt-2">
                        <button type="submit" className={`px-8 py-2 rounded-lg font-bold text-white shadow-lg transition-transform active:scale-95 ${
                            editId ? 'bg-amber-500 hover:bg-amber-600' : 'bg-blue-600 hover:bg-blue-700'
                        }`}>
                            {editId ? "Update Staff" : "Register Staff"}
                        </button>
                        {editId && (
                            <button type="button" onClick={() => {setEditId(null); setFormData({name:'', email:'', designation:''})}}
                                className="px-6 py-2 bg-slate-200 text-slate-600 rounded-lg hover:bg-slate-300 font-medium">
                                Cancel
                            </button>
                        )}
                    </div>
                </form>
            </div>

            {/* Table Section */}
            <div className="overflow-hidden bg-white rounded-xl shadow-lg border border-slate-100">
                <table className="w-full text-left">
                    <thead className="bg-slate-50 text-slate-500 text-sm uppercase tracking-wider">
                        <tr>
                            <th className="px-6 py-4 font-semibold">Staff Member</th>
                            <th className="px-6 py-4 font-semibold">Email</th>
                            <th className="px-6 py-4 font-semibold text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {staffList.map(s => (
                            <tr key={s.id} className="hover:bg-slate-50/50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="font-bold text-slate-800">{s.name}</div>
                                    <div className="text-xs text-blue-600 font-medium">{s.designation}</div>
                                </td>
                                <td className="px-6 py-4 text-slate-600">{s.email}</td>
                                <td className="px-6 py-4">
                                    <div className="flex justify-center space-x-4">
                                        <button onClick={() => handleEdit(s)} className="text-slate-400 hover:text-amber-500 transition-colors">
                                            <Edit size={20}/>
                                        </button>
                                        <button onClick={() => handleDelete(s.id)} className="text-slate-400 hover:text-rose-500 transition-colors">
                                            <Trash2 size={20}/>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
        </div>
    );
};

export default StaffManagement;
