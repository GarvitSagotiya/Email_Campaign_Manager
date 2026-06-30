import React, { useState, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { UserPlus, Mail, Lock, Eye, EyeOff, User, ShieldCheck, CheckCircle2 } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const navigate = useNavigate();
  const containerRef = useRef(); 
  const cardRef = useRef();
  const successRef = useRef();

  // --- GSAP Entrance Animation ---
  useGSAP(() => {
    const tl = gsap.timeline();
    
    // Now safely runs because elements with .bg-element class exist in the DOM below
    tl.fromTo(".bg-element", 
      { opacity: 0, scale: 0.8 }, 
      { opacity: 1, scale: 1, duration: 1.2, stagger: 0.2, ease: "power2.out" }
    );
    
    tl.fromTo(cardRef.current, 
      { y: 60, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.8, ease: "back.out(1.2)" }, 
      "-=0.8"
    );
    
    tl.fromTo(".form-item", 
      { x: -20, opacity: 0 }, 
      { x: 0, opacity: 1, duration: 0.4, stagger: 0.08, ease: "power2.out" }, 
      "-=0.4"
    );
  }, { scope: containerRef });

  const validate = () => {
    let newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Full name is required";
    if (!formData.email || !/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Valid email is required";
    if (formData.password.length < 6) newErrors.password = "Min 6 characters";
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = "Passwords do not match";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setIsSuccess(true);
      
      // Animate the custom dark mode alert overlay
      gsap.fromTo(successRef.current, 
        { scale: 0.8, opacity: 0 }, 
        { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.7)" }
      );
      
      setTimeout(() => {
        gsap.to(containerRef.current, { 
          opacity: 0, 
          duration: 0.5, 
          onComplete: () => navigate('/login') 
        });
      }, 2000);
    }
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-[#020617] flex items-center justify-center p-4 overflow-hidden relative text-white">
      
      {/* --- BACKGROUND VISUALS --- */}
      {/* Subtle blueprints cyber grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-25" />

      {/* FIXED: Added 'bg-element' to the class lists so GSAP targets are found smoothly */}
      <div className="bg-element absolute top-[-10%] right-[-5%] w-[45%] h-[45%] bg-blue-600/20 rounded-full blur-[120px] animate-pulse" 
           style={{ animationDuration: '9s' }} />
      
      <div className="bg-element absolute bottom-[-10%] left-[-5%] w-[40%] h-[40%] bg-indigo-600/20 rounded-full blur-[120px] animate-pulse" 
           style={{ animationDuration: '11s' }} />

      {/* Cyber ambient scan line environment */}
      <div className="absolute inset-0 bg-[linear-gradient(transparent_0%,rgba(56,189,248,0.03)_50%,transparent_100%)] bg-[size:100%_8px] pointer-events-none" />

      {/* --- SUCCESS ALERT OVERLAY --- */}
      {isSuccess && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
          <div ref={successRef} className="bg-[#0f172a] border border-green-500/30 p-8 rounded-3xl text-center max-w-sm w-full shadow-[0_0_50px_-12px_rgba(34,197,94,0.3)]">
            <CheckCircle2 className="text-green-500 mx-auto mb-4 animate-bounce" size={48} />
            <h2 className="text-2xl font-bold mb-2">Account Created!</h2>
            <p className="text-gray-400 text-sm">Redirecting you to the system login interface...</p>
          </div>
        </div>
      )}

      {/* --- REGISTER CARD --- */}
      <div ref={cardRef} className={`w-full max-w-lg bg-[#0f172a]/80 border border-blue-500/20 rounded-3xl shadow-2xl p-8 md:p-10 relative z-10 backdrop-blur-xl transition-all duration-500 ${isSuccess ? 'blur-md opacity-50 scale-95' : ''}`}>
        
        {/* Card Header */}
        <div className="text-center mb-8">
          <div className="form-item inline-flex p-3 bg-blue-500/10 rounded-xl mb-4 border border-blue-500/20">
            <UserPlus className="text-blue-500" size={32} />
          </div>
          <h1 className="form-item text-3xl font-bold tracking-tighter">Join BRIDGE<span className="text-blue-500">MAIL</span></h1>
          <p className="form-item text-gray-400 mt-2 text-sm uppercase tracking-widest font-medium">Create your engine account</p>
        </div>

        {/* Register Fields */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Name Input */}
            <div className="form-item space-y-2">
              <label className="text-sm font-medium text-gray-300 ml-1">Full Name</label>
              <div className="relative group">
                <User className="absolute left-3 top-3 text-gray-500 group-focus-within:text-blue-500 transition-colors" size={18} />
                <input 
                  type="text" 
                  className={`w-full bg-[#020617]/50 border ${errors.name ? 'border-red-500/50' : 'border-gray-700'} rounded-xl py-2.5 pl-10 text-white outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all placeholder:text-gray-600`} 
                  placeholder="Full Name" 
                  value={formData.name} 
                  onChange={(e) => setFormData({...formData, name: e.target.value})} 
                />
              </div>
              {errors.name && <p className="text-red-500 text-[10px] mt-1 ml-1">{errors.name}</p>}
            </div>
            
            {/* Email Input */}
            <div className="form-item space-y-2">
              <label className="text-sm font-medium text-gray-300 ml-1">Email</label>
              <div className="relative group">
                <Mail className="absolute left-3 top-3 text-gray-500 group-focus-within:text-blue-500 transition-colors" size={18} />
                <input 
                  type="email" 
                  className={`w-full bg-[#020617]/50 border ${errors.email ? 'border-red-500/50' : 'border-gray-700'} rounded-xl py-2.5 pl-10 text-white outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all placeholder:text-gray-600`} 
                  placeholder="name@company.com" 
                  value={formData.email} 
                  onChange={(e) => setFormData({...formData, email: e.target.value})} 
                />
              </div>
              {errors.email && <p className="text-red-500 text-[10px] mt-1 ml-1">{errors.email}</p>}
            </div>
          </div>

          {/* Create Password Input */}
          <div className="form-item space-y-2">
            <label className="text-sm font-medium text-gray-300 ml-1">Password</label>
            <div className="relative group">
              <Lock className="absolute left-3 top-3 text-gray-500 group-focus-within:text-blue-500 transition-colors" size={18} />
              <input 
                type={showPassword ? "text" : "password"} 
                className={`w-full bg-[#020617]/50 border ${errors.password ? 'border-red-500/50' : 'border-gray-700'} rounded-xl py-2.5 pl-10 pr-10 text-white outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all placeholder:text-gray-600`} 
                placeholder="••••••••" 
                value={formData.password} 
                onChange={(e) => setFormData({...formData, password: e.target.value})} 
              />
              <button 
                type="button" 
                onClick={() => setShowPassword(!showPassword)} 
                className="absolute right-3 top-3 text-gray-500 hover:text-gray-300 transition-colors"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.password && <p className="text-red-500 text-[10px] mt-1 ml-1">{errors.password}</p>}
          </div>

          {/* Confirm Password Input */}
          <div className="form-item space-y-2">
            <label className="text-sm font-medium text-gray-300 ml-1">Confirm Password</label>
            <div className="relative group">
              <ShieldCheck className="absolute left-3 top-3 text-gray-500 group-focus-within:text-blue-500 transition-colors" size={18} />
              <input 
                type="password" 
                className={`w-full bg-[#020617]/50 border ${errors.confirmPassword ? 'border-red-500/50' : 'border-gray-700'} rounded-xl py-2.5 pl-10 text-white outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all placeholder:text-gray-600`} 
                placeholder="••••••••" 
                value={formData.confirmPassword} 
                onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})} 
              />
            </div>
            {errors.confirmPassword && <p className="text-red-500 text-[10px] mt-1 ml-1">{errors.confirmPassword}</p>}
          </div>

          {/* Action Button */}
          <button 
            type="submit" 
            className="form-item w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl flex items-center justify-center space-x-2 transition-all shadow-lg shadow-blue-900/40 active:scale-95 mt-6"
          >
            <UserPlus size={20} />
            <span>Create Account</span>
          </button>
        </form>

        {/* Footer Redirect */}
        <div className="form-item mt-8 pt-6 border-t border-gray-800/50 text-center">
          <p className="text-gray-500 text-sm">
            Already have an account?{' '}
            <Link to="/login" className="text-blue-500 font-medium hover:text-blue-400 transition-colors">
              Sign in instead
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;