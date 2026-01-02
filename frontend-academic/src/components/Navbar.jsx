import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, 
  Building2, 
  BookOpen, 
  Library, 
  LogOut,
  GraduationCap,
  Menu,
  X,
  UserCheck
} from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/");
  };

  const navLinks = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Departments", path: "/departments", icon: Building2 },
    { name: "Courses", path: "/courses", icon: BookOpen },
    { name: "Subjects", path: "/subjects", icon: Library },
    { name: "Staff", path: "/staffmanagement", icon: UserCheck },
    { name: "Assignments", path: "/facultySubjectAssignment", icon: Library },
  ];

  const linkClass = (path) => {
    const isActive = location.pathname === path;
    return `flex items-center gap-2.5 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300
     ${isActive 
         ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200" 
         : "text-slate-600 hover:bg-slate-100 hover:text-indigo-600"}`;
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-[100] bg-white/70 backdrop-blur-xl border-b border-slate-200/60 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex justify-between items-center">
          
          {/* BRAND LOGO */}
          <Link to="/dashboard" className="flex items-center gap-2.5 group">
            <div className="bg-indigo-600 p-2 rounded-xl group-hover:rotate-6 transition-transform duration-300">
              <GraduationCap className="text-white w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-slate-900 leading-none tracking-tight">
                Annamacharya
              </span>
              <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">
                University
              </span>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION (Hidden on mobile) */}
          <div className="hidden xl:flex items-center gap-1 bg-slate-100/50 p-1 rounded-2xl border border-slate-200/50">
            {navLinks.map((link) => (
              <Link key={link.path} to={link.path} className={linkClass(link.path)}>
                <link.icon className="w-4 h-4" />
                <span>{link.name}</span>
              </Link>
            ))}
          </div>

          {/* RIGHT SIDE ACTIONS */}
          <div className="flex items-center gap-3">
            <button
              onClick={logout}
              className="hidden md:flex items-center gap-2 px-4 py-2 text-slate-600 hover:text-red-600 font-bold text-sm transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>

            {/* MOBILE HAMBURGER BUTTON */}
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="xl:hidden p-2.5 rounded-xl bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 transition-all border border-slate-200"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* MOBILE MENU PANEL */}
        <div className={`xl:hidden absolute top-[calc(100%+1px)] left-0 w-full bg-white/95 backdrop-blur-2xl border-b border-slate-200 transition-all duration-300 ease-in-out transform origin-top ${
          isOpen ? "opacity-100 scale-y-100 visible" : "opacity-0 scale-y-95 invisible"
        }`}>
          <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path}
                className={`flex items-center gap-4 p-4 rounded-2xl border transition-all ${
                  location.pathname === link.path 
                  ? "bg-indigo-50 border-indigo-200 text-indigo-600" 
                  : "bg-slate-50 border-transparent text-slate-600"
                }`}
              >
                <div className={`p-2 rounded-lg ${location.pathname === link.path ? "bg-indigo-600 text-white" : "bg-white text-slate-400 shadow-sm"}`}>
                  <link.icon className="w-5 h-5" />
                </div>
                <span className="font-bold">{link.name}</span>
              </Link>
            ))}
            
            <button
              onClick={logout}
              className="flex items-center gap-4 p-4 rounded-2xl bg-red-50 text-red-600 border border-red-100 mt-2 sm:col-span-2"
            >
              <div className="p-2 rounded-lg bg-red-600 text-white">
                <LogOut className="w-5 h-5" />
              </div>
              <span className="font-bold">Sign Out from Account</span>
            </button>
          </div>
        </div>
      </nav>

      {/* BLURRY BACKGROUND DECORATION */}
      <div className="fixed top-0 left-0 w-full h-1 pointer-events-none bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-20 z-[101]"></div>
      
      {/* OFFSET FOR CONTENT */}
      <div className="h-16"></div>
    </>
  );
}
