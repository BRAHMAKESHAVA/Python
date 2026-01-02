// import { useEffect, useState } from "react";
// import api from "../api/api";
// import Navbar from "../components/Navbar";

// export default function Semester() {
//   const [courses, setCourses] = useState([]);
//   const [courseId, setCourseId] = useState("");
//   const [semesterNumber, setSemesterNumber] = useState("");
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     api.get("/courses")
//       .then(res => setCourses(res.data))
//       .catch(() => alert("Backend not running"));
//   }, []);

//   const save = async () => {
//     if (!courseId || !semesterNumber) {
//       alert("All fields are required");
//       return;
//     }

//     try {
//       setLoading(true);
//       await api.post(`/semesters/${courseId}`, {
//         semesterNumber,
//       });
//       alert("Semester Added Successfully");
//       setSemesterNumber("");
//     } catch (e) {
//       alert("Error while saving semester");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <>
//       <Navbar />

//       <div className="min-h-screen bg-gray-100 p-8">
//         <div className="max-w-xl mx-auto bg-white rounded-xl shadow-lg p-6">

//           {/* Title */}
//           <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
//             Add Semester
//           </h2>

//           {/* Course Dropdown */}
//           <div className="mb-4">
//             <label className="block text-gray-600 mb-1">
//               Course
//             </label>
//             <select
//               className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
//               value={courseId}
//               onChange={e => setCourseId(e.target.value)}
//             >
//               <option value="">Select Course</option>
//               {courses.map(c => (
//                 <option key={c.id} value={c.id}>
//                   {c.name}
//                 </option>
//               ))}
//             </select>
//           </div>

//           {/* Semester Number */}
//           <div className="mb-6">
//             <label className="block text-gray-600 mb-1">
//               Semester Number
//             </label>
//             <input
//               type="number"
//               placeholder="e.g. 1"
//               className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
//               value={semesterNumber}
//               onChange={e => setSemesterNumber(e.target.value)}
//             />
//           </div>

//           {/* Button */}
//           <button
//             onClick={save}
//             disabled={loading}
//             className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold
//                        hover:bg-indigo-700 transition disabled:opacity-50"
//           >
//             {loading ? "Saving..." : "Add Semester"}
//           </button>
//         </div>
//       </div>
//     </>
//   );
// }
