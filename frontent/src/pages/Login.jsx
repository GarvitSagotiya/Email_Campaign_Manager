import React, { useState, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { LogIn, Mail, Lock, Eye, EyeOff, ShieldCheck, CheckCircle2 } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false); // State to trigger beautiful success alert
  
  const navigate = useNavigate();
  const containerRef = useRef();
  const cardRef = useRef();
  const successAlertRef = useRef();

  // --- GSAP Entrance Animation ---
  useGSAP(() => {
    const tl = gsap.timeline();

    // FIXED: safely animates now because elements with .bg-element class exist in the DOM below
    tl.fromTo(".bg-element", 
      { opacity: 0, scale: 0.8 }, 
      { opacity: 1, scale: 1, duration: 1.2, stagger: 0.2, ease: "power2.out" }
    );

    tl.fromTo(cardRef.current, 
      { y: 60, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.8, ease: "back.out(1.7)" },
      "-=0.8"
    );

    tl.fromTo(".form-item", 
      { y: 20, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.4, stagger: 0.1, ease: "power2.out" },
      "-=0.4"
    );
  }, { scope: containerRef });

  const validate = () => {
    let newErrors = {};
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setIsSuccess(true); // Fire success panel markup

      // Pop-in the custom enterprise confirmation dialog box
      gsap.fromTo(successAlertRef.current,
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.5)" }
      );

      // Gracefully transition environment opacity to zero before updating React-Router destination
      setTimeout(() => {
        gsap.to(containerRef.current, { 
          opacity: 0, 
          duration: 0.4, 
          onComplete: () => navigate('/dashboard') 
        });
      }, 1800);
    }
  };

  // Helper function for a smooth fluid exit animation to register component
  const handleRegisterRedirect = (e) => {
    e.preventDefault();
    gsap.to(cardRef.current, {
      x: -30,
      opacity: 0,
      duration: 0.4,
      ease: "power2.in",
      onComplete: () => navigate('/register')
    });
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-[#020617] flex items-center justify-center p-4 overflow-hidden relative text-white">
      
      {/* --- ATTRACTIVE BACKGROUND ELEMENTS (Synced perfectly with Register.jsx) --- */}
      
      {/* 1. Technical Cyber Blueprint Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-25" />

      {/* 2. Dynamic Gradient Pulsing Glows */}
      <div className="bg-element absolute top-[-10%] left-[-5%] w-[45%] h-[45%] bg-blue-600/20 rounded-full blur-[120px] animate-pulse" 
           style={{ animationDuration: '8s' }} />
      
      <div className="bg-element absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px] animate-pulse" 
           style={{ animationDuration: '12s' }} />

      {/* 3. Subtle Floating Ambient Particles */}
      <div className="absolute top-1/4 right-1/4 w-1 h-1 bg-blue-400 rounded-full animate-ping opacity-40" />
      <div className="absolute bottom-1/3 left-10 w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce opacity-30" style={{ animationDuration: '3s' }} />

      {/* 4. Scanner Line Environment Matrix */}
      <div className="absolute inset-0 bg-[linear-gradient(transparent_0%,rgba(56,189,248,0.03)_50%,transparent_100%)] bg-[size:100%_8px] pointer-events-none" />

      {/* --- ATTRACTIVE SUCCESS ALERT OVERLAY --- */}
      {isSuccess && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
          <div ref={successAlertRef} className="bg-[#0f172a] border border-blue-500/30 p-8 rounded-3xl text-center max-w-sm w-full shadow-[0_0_60px_-10px_rgba(37,99,235,0.4)]">
            <div className="inline-flex p-4 bg-blue-500/10 rounded-full mb-4 border border-blue-500/20">
              <CheckCircle2 className="text-blue-500 RegalGlow animate-pulse" size={44} />
            </div>
            <h2 className="text-2xl font-bold mb-2">Access Granted</h2>
            <p className="text-gray-400 text-sm leading-relaxed">Initializing marketing campaigns dashboard and syncing security profiles...</p>
          </div>
        </div>
      )}

      {/* --- LOGIN FORM CARD --- */}
      <div 
        ref={cardRef} 
        className={`w-full max-w-md bg-[#0f172a]/80 border border-blue-500/20 rounded-3xl shadow-[0_0_50px_-12px_rgba(30,58,138,0.5)] p-8 relative z-10 backdrop-blur-xl transition-all duration-500 ${isSuccess ? 'blur-md scale-95 opacity-40' : ''}`}
      >
        
        {/* Header Branding */}
        <div className="text-center mb-10">
          <div className="form-item inline-flex p-3 bg-blue-500/10 rounded-xl mb-4 border border-blue-500/20">
            <ShieldCheck className="text-blue-500" size={32} />
          </div>
          <h1 className="form-item text-3xl font-bold text-white tracking-tighter">
            BRIDGE<span className="text-blue-500">MAIL</span>
          </h1>
          <p className="form-item text-gray-400 mt-2 text-sm uppercase tracking-widest font-medium">Enterprise Engine</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email Area */}
          <div className="form-item space-y-2">
            <label className="text-sm font-medium text-gray-300 ml-1">Email Address</label>
            <div className="relative group">
              <Mail className="absolute left-3 top-3 text-gray-500 group-focus-within:text-blue-500 transition-colors" size={20} />
              <input 
                type="email"
                className={`w-full bg-[#020617]/50 border ${errors.email ? 'border-red-500/50' : 'border-gray-700'} rounded-xl py-3 pl-10 pr-4 text-white focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 outline-none transition-all placeholder:text-gray-600`}
                placeholder="name@company.com"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
            {errors.email && <p className="text-red-500 text-xs mt-1 ml-1 font-medium">{errors.email}</p>}
          </div>

          {/* Password Area */}
          <div className="form-item space-y-2">
            <div className="flex justify-between items-center px-1">
              <label className="text-sm font-medium text-gray-300">Password</label>
              <button type="button" className="text-xs text-blue-500 hover:text-blue-400 transition-colors font-medium">Forgot Password?</button>
            </div>
            <div className="relative group">
              <Lock className="absolute left-3 top-3 text-gray-500 group-focus-within:text-blue-500 transition-colors" size={20} />
              <input 
                type={showPassword ? "text" : "password"}
                className={`w-full bg-[#020617]/50 border ${errors.password ? 'border-red-500/50' : 'border-gray-700'} rounded-xl py-3 pl-10 pr-10 text-white focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 outline-none transition-all placeholder:text-gray-600`}
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
              />
              <button 
                type="button" 
                onClick={() => setShowPassword(!showPassword)} 
                className="absolute right-3 top-3 text-gray-500 hover:text-gray-300 transition-colors"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            {errors.password && <p className="text-red-500 text-xs mt-1 ml-1 font-medium">{errors.password}</p>}
          </div>

          {/* Secure Engine Authorization Trigger */}
          <button 
            type="submit" 
            className="form-item w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl flex items-center justify-center space-x-2 transition-all shadow-lg shadow-blue-900/40 active:scale-95 mt-2"
          >
            <LogIn size={20} />
            <span>Sign In to Engine</span>
          </button>
        </form>

        {/* Create Account Path Link */}
        <div className="form-item mt-8 pt-6 border-t border-gray-800/50 text-center">
          <p className="text-gray-400 text-sm">
            Don't have an account?{' '}
            <Link 
              to="/register" 
              onClick={handleRegisterRedirect}
              className="text-blue-500 font-semibold hover:text-blue-400 transition-colors inline-block"
            >
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;