import { useRef } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Mail, FileText, LogOut } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const MainLayout = () => {
  const location = useLocation();
  const navigate = useNavigate(); // Hook added to handle programmatic navigation
  
  // Outer frame layout ref for the exit animation trigger
  const mainLayoutRef = useRef(null);
  const sidebarRef = useRef(null);
  const headerRef = useRef(null);
  const contentRef = useRef(null);

  // --- GSAP Initial Load Animations ---
  useGSAP(() => {
    const tl = gsap.timeline();

    // 1. Slide sidebar in from the left
    tl.from(sidebarRef.current, {
      x: -300,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out"
    });

    // 2. Fade header down from the top
    tl.from(headerRef.current, {
      y: -50,
      opacity: 0,
      duration: 0.6,
      ease: "power2.out"
    }, "-=0.4");

    // 3. Stagger in the header elements (Title, Profile)
    // FIX: Removing specific inner scope constraints allows this target to map natively
    tl.from(".header-item", {
      y: -20,
      opacity: 0,
      stagger: 0.1,
      duration: 0.4,
      ease: "back.out(1.7)"
    }, "-=0.2");

    // 4. Fade in the main screen nested views
    tl.from(contentRef.current, {
      opacity: 0,
      duration: 0.8,
    }, "-=0.2");
  }, []); 

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Templates', path: '/templates', icon: <FileText size={20} /> },
    { name: 'New Campaign', path: '/campaigns/new', icon: <Mail size={20} /> },
  ];

  // --- LOGOUT ENGINE TRIGGER ---
  const handleLogout = () => {
    // Elegant exit timeline sequence
    const exitTl = gsap.timeline();

    // Animate inner viewport elements shrinking slightly
    exitTl.to([sidebarRef.current, headerRef.current, contentRef.current], {
      scale: 0.96,
      opacity: 0,
      duration: 0.4,
      stagger: 0.05,
      ease: "power2.in",
      onComplete: () => {
        // Safe programmatic navigation to login route
        navigate('/login');
      }
    });
  };

  return (
    <div ref={mainLayoutRef} className="flex h-screen bg-slate-950 text-slate-100 overflow-hidden">
      {/* Sidebar Section */}
      <aside ref={sidebarRef} className="w-64 bg-slate-900 text-white flex flex-col shadow-xl z-20 border-r border-slate-800/40">
        <div className="p-6 border-b border-slate-800">
          <h1 className="text-xl font-bold tracking-wider">BRIDGE<span className="text-blue-400">MAIL</span></h1>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => {
            const isActive = location.pathname.includes(item.path);
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center space-x-3 p-3 rounded-lg transition-colors ${
                  isActive ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/10' : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                {item.icon}
                <span className="font-medium">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* FUNCTIONAL LOGOUT CONTAINER */}
        <div className="p-4 border-t border-slate-800">
          <button 
            onClick={handleLogout}
            className="flex items-center space-x-3 p-3 w-full text-slate-400 hover:bg-red-500/10 hover:text-red-400 rounded-lg transition-colors group cursor-pointer"
          >
            <LogOut size={20} className="group-hover:-translate-x-0.5 transition-transform" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Viewport Context */}
      <main className="flex-1 flex flex-col overflow-hidden relative bg-slate-950">
        {/* Top View Header tracking location paths */}
        <header ref={headerRef} className="h-16 bg-slate-900 border-b border-slate-800 flex items-center px-8 justify-between shadow-sm z-10">
          <h2 className="header-item text-xl font-semibold text-slate-100 capitalize">
            {location.pathname.split('/')[1]?.replace('-', ' ') || 'Dashboard'}
          </h2>
          
          <div className="flex items-center space-x-5">
            {/* User Account Indicators */}
            <div className="header-item flex items-center space-x-3 border-slate-800 pl-5">
              <span className="text-xs text-slate-400 font-medium hidden sm:block">Garvit Sagotiya</span>
              <div className="w-9 h-9 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold shadow-lg shadow-blue-500/20 cursor-pointer hover:scale-105 transition-transform">
                GS
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic Nested Route Content Injection Portal */}
        <div ref={contentRef} className="flex-1 overflow-auto p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default MainLayout;