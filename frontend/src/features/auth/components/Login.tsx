import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../../../components/ui/Button';
import { useAuthStore } from '../../../store/useAuthStore';
import { authService } from '../../../services/auth.service';
import { toast } from 'sonner';
import { Eye, EyeOff, Lock, Mail, AlertCircle, X, GraduationCap, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const loginSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  rememberMe: z.boolean().optional(),
});

type LoginFormValues = z.infer<typeof loginSchema>;

// Modern SaaS Style Input Component (no floating label, no absolute positioning, Vercel/Linear design)
const FloatingInput = ({
  id,
  label,
  type,
  icon: Icon,
  error,
  register,
  showPasswordToggle,
  showPassword,
  setShowPassword,
}: {
  id: string;
  label: string;
  type: string;
  icon: any;
  error?: string;
  register: any;
  showPasswordToggle?: boolean;
  showPassword?: boolean;
  setShowPassword?: (val: boolean) => void;
}) => {
  const shakeVariants = {
    error: {
      x: [0, -8, 8, -8, 8, -4, 4, 0],
      transition: { duration: 0.4 }
    },
    idle: { x: 0 }
  };

  return (
    <div className="flex flex-col w-full select-none">
      {/* Label outside input, static above, 14px gap (mb-3.5) */}
      <label
        htmlFor={id}
        className="text-[13px] font-bold text-zinc-400 uppercase tracking-wider mb-3.5 block pointer-events-none pl-[48px]"
      >
        {label}
      </label>

      <motion.div
        animate={error ? "error" : "idle"}
        variants={shakeVariants}
        className="relative group w-full"
      >
        {/* Soft focus green glow background */}
        <div className="absolute -inset-1.5 bg-emerald-500 rounded-[20px] opacity-0 group-focus-within:opacity-12 transition-opacity duration-300 blur-md pointer-events-none z-0" />

        {/* 
          Input Wrapper Box
          - height: 60px (h-[60px])
          - display: flex (flex items-center)
          - padding-left: 12px (pl-3)
          - padding-right: 16px (pr-4)
        */}
        <div className={`flex items-center h-[60px] pl-3 pr-4 rounded-[16px] bg-[#12161C]/90 border transition-all duration-300 relative z-10 ${
          error 
            ? 'border-destructive/40 shadow-[0_0_15px_rgba(239,68,68,0.06)]' 
            : 'border-white/[0.08] group-focus-within:border-[#2DD4BF]/45 group-focus-within:shadow-[0_0_15px_rgba(45,212,191,0.06),inset_0_1px_0_rgba(255,255,255,0.05)] group-hover:border-white/10'
        }`}>
          {/* Centered Left Icon */}
          <div className="text-zinc-500 group-focus-within:text-[#2DD4BF] group-hover:text-zinc-400 transition-colors flex items-center justify-center mr-4">
            <Icon className="h-5 w-5" />
          </div>

          {/* Actual Input */}
          <input
            id={id}
            type={type}
            className="flex-1 bg-transparent border-none outline-none text-[16px] font-semibold text-[#F8FAFC] leading-none p-0"
            {...register}
          />

          {/* Password toggle eye */}
          {showPasswordToggle && setShowPassword && (
            <div className="flex items-center justify-center ml-3.5">
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-zinc-500 hover:text-zinc-300 transition-colors focus:outline-none flex items-center justify-center p-1"
              >
                <motion.div
                  whileHover={{ scale: 1.15, rotate: 12 }}
                  whileTap={{ scale: 0.85 }}
                  animate={{ rotate: showPassword ? 180 : 0 }}
                  transition={{ type: 'spring', stiffness: 350, damping: 22 }}
                >
                  {showPassword ? <EyeOff className="h-4.5 w-4.5 text-[#2DD4BF]" /> : <Eye className="h-4.5 w-4.5" />}
                </motion.div>
              </button>
            </div>
          )}
        </div>
      </motion.div>

      {/* Validation error with 8px spacing (mt-2) */}
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[12px] font-medium text-destructive mt-2 pl-[48px] flex items-center space-x-1"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          <span>{error}</span>
        </motion.p>
      )}
    </div>
  );
};

export const Login = () => {
  const navigate = useNavigate();
  const { login, isLoading } = useAuthStore();
  const [showPassword, setShowPassword] = useState(false);
  const [authStatus, setAuthStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [socialLoading, setSocialLoading] = useState<'google' | 'github' | 'linkedin' | null>(null);
  
  const [checked, setChecked] = useState(!!localStorage.getItem('rememberedEmail'));
  const [oauthModal, setOauthModal] = useState<{ isOpen: boolean; provider: string } | null>(null);
  const [ripples, setRipples] = useState<{ x: number; y: number; id: number }[]>([]);
  
  // Segmented role switcher control
  const roles = ['Student', 'Faculty', 'Admin'] as const;
  const [selectedRole, setSelectedRole] = useState<'Student' | 'Faculty' | 'Admin'>('Student');

  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    mode: 'onTouched',
    defaultValues: {
      email: localStorage.getItem('rememberedEmail') || '',
      rememberMe: !!localStorage.getItem('rememberedEmail'),
    }
  });

  const handleButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();
    setRipples((prev) => [...prev, { x, y, id }]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 850);
  };

  const onSubmit = async (data: LoginFormValues) => {
    setAuthStatus('idle');
    try {
      const backendRole = selectedRole === 'Student' 
        ? 'STUDENT' 
        : selectedRole === 'Faculty' 
          ? 'TEACHER' 
          : 'ADMIN';

      await login({
        email: data.email,
        password: data.password,
        role: backendRole,
      });

      if (data.rememberMe) {
        localStorage.setItem('rememberedEmail', data.email);
      } else {
        localStorage.removeItem('rememberedEmail');
      }

      setAuthStatus('success');
      toast.success('Successfully logged in!');
      
      setTimeout(() => {
        const currentUser = useAuthStore.getState().user;
        if (currentUser?.role === 'STUDENT') {
          navigate('/student/dashboard');
        } else if (currentUser?.role === 'TEACHER') {
          navigate('/faculty/dashboard');
        } else if (currentUser?.role === 'ADMIN') {
          navigate('/admin/dashboard');
        } else {
          navigate('/dashboard');
        }
      }, 1000);
    } catch (err: any) {
      setAuthStatus('error');
      const message = err.response?.data?.message || err.message || 'Login failed';
      toast.error(message);
    }
  };

  const handleSocialLogin = async (provider: 'google' | 'github' | 'linkedin') => {
    setSocialLoading(provider);
    try {
      await authService.oauth(provider, 'auth-code-handshake');
      toast.success(`Successfully authenticated with ${provider}!`);
      const currentUser = useAuthStore.getState().user;
      if (currentUser?.role === 'STUDENT') {
        navigate('/student/dashboard');
      } else if (currentUser?.role === 'TEACHER') {
        navigate('/faculty/dashboard');
      } else if (currentUser?.role === 'ADMIN') {
        navigate('/admin/dashboard');
      } else {
        navigate('/dashboard');
      }
    } catch (err: any) {
      if (err.response?.status === 412 || err.response?.data?.status === 'unconfigured') {
        setOauthModal({ isOpen: true, provider });
      } else {
        toast.error(`Authentication with ${provider} failed. Please try again.`);
      }
    } finally {
      setSocialLoading(null);
    }
  };


  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
        delayChildren: 0.08
      }
    }
  };

  const itemVariants: any = {
    hidden: { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" }
    }
  };

  const socialButtonVariants: any = {
    hover: {
      y: -4,
      scale: 1.02,
      boxShadow: '0 12px 30px rgba(0, 0, 0, 0.35), 0 0 20px rgba(45, 212, 191, 0.12)',
      borderColor: 'rgba(45, 212, 191, 0.45)',
      backgroundColor: 'rgba(255, 255, 255, 0.06)',
      transition: { duration: 0.2, ease: "easeOut" }
    }
  };

  const socialIconVariants = {
    hover: {
      rotate: 8,
      scale: 1.08
    }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8 select-none relative"
    >
      <style>{`
        @keyframes ripple {
          from {
            width: 0px;
            height: 0px;
            opacity: 0.55;
          }
          to {
            width: 350px;
            height: 350px;
            opacity: 0;
          }
        }
        .animate-ripple {
          animation: ripple 0.85s cubic-bezier(0.1, 0.8, 0.3, 1) forwards;
        }
        .underline-slide {
          position: relative;
        }
        .underline-slide::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: -2px;
          width: 100%;
          height: 1px;
          background-color: #10B981;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .underline-slide:hover::after {
          transform: scaleX(1);
        }
        .gradient-btn {
          background: linear-gradient(135deg, #10B981 0%, #2DD4BF 100%);
          background-size: 200% 100%;
          transition: background-position 0.4s ease, box-shadow 0.3s ease, transform 0.2s ease;
        }
        .gradient-btn:hover {
          background-position: 100% 0;
          box-shadow: 0 0 25px rgba(16, 185, 129, 0.45);
          transform: translateY(-2px);
        }
        input:-webkit-autofill,
        input:-webkit-autofill:hover, 
        input:-webkit-autofill:focus, 
        input:-webkit-autofill:active {
          -webkit-box-shadow: 0 0 0px 1000px #12161C inset !important;
          -webkit-text-fill-color: #F8FAFC !important;
          transition: background-color 5000s ease-in-out 0s;
        }
        /* Hide default Edge/Chrome reveal and clear icons */
        input::-ms-reveal,
        input::-ms-clear {
          display: none !important;
        }
      `}</style>

      {/* TOP BAR: Logo & Badge */}
      <motion.div 
        variants={itemVariants}
        className="flex items-center justify-between"
      >
        <div className="flex items-center space-x-2.5">
          <div className="h-8.5 w-8.5 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center border border-emerald-500/20 shadow-md">
            <GraduationCap className="h-4.5 w-4.5 text-black stroke-[2.5]" />
          </div>
          <span className="text-[15px] font-extrabold text-[#F8FAFC] tracking-wide">
            Smart Campus ERP
          </span>
        </div>
        
        <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-950/40 border border-emerald-800/35 text-emerald-400 text-[10px] font-extrabold tracking-wider uppercase animate-pulse">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          <span>Enterprise</span>
        </span>
      </motion.div>

      {/* Welcome Message */}
      <motion.div variants={itemVariants} className="space-y-2">
        <h2 className="text-[38px] font-black tracking-tight text-[#F8FAFC] leading-none">
          Welcome Back
        </h2>
        <p className="text-[16px] text-zinc-400 font-medium">
          Access your digital academic workspace securely.
        </p>
      </motion.div>

      {/* Role selector Segmented Control */}
      <motion.div variants={itemVariants}>
        <div className="relative flex p-1 bg-white/[0.01] border border-white/[0.05] rounded-2xl">
          {roles.map((role) => {
            const isActive = selectedRole === role;
            return (
              <button
                key={role}
                type="button"
                onClick={() => setSelectedRole(role)}
                className={`relative flex-1 py-2 text-sm font-semibold transition-colors duration-200 focus:outline-none z-10 ${
                  isActive ? 'text-emerald-400' : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeRolePill"
                    className="absolute inset-0 bg-white/[0.03] border border-white/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] rounded-xl z-0"
                    transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                  />
                )}
                <span>{role}</span>
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Rebuilt Form Layout */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        
        {/* Email Input Field */}
        <motion.div variants={itemVariants}>
          <FloatingInput
            id="email"
            label="College Email Address"
            type="email"
            icon={Mail}
            error={errors.email?.message}
            register={register('email')}
          />
        </motion.div>
        
        {/* Password Input Field */}
        <motion.div variants={itemVariants}>
          <FloatingInput
            id="password"
            label="Security Password"
            type={showPassword ? 'text' : 'password'}
            icon={Lock}
            error={errors.password?.message}
            register={register('password')}
            showPasswordToggle={true}
            showPassword={showPassword}
            setShowPassword={setShowPassword}
          />
        </motion.div>

        {/* Action Row */}
        <motion.div 
          variants={itemVariants}
          className="flex items-center justify-between text-[14px] pt-1"
        >
          <label className="flex items-center space-x-3 cursor-pointer group">
            <div className="relative">
              <input
                type="checkbox"
                className="sr-only"
                {...register('rememberMe', {
                  onChange: (e) => setChecked(e.target.checked)
                })}
              />
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                animate={{
                  backgroundColor: checked ? 'rgba(16, 185, 129, 0.9)' : 'rgba(255, 255, 255, 0.02)',
                  borderColor: checked ? 'rgb(16, 185, 129)' : 'rgba(255,255,255,0.15)'
                }}
                className="h-5 w-5 rounded-[6px] border flex items-center justify-center transition-colors shadow-md"
              >
                {checked && (
                  <motion.svg
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="h-3.5 w-3.5 text-black stroke-[3.5]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </motion.svg>
                )}
              </motion.div>
            </div>
            <span className="text-[#94A3B8] group-hover:text-[#F8FAFC] transition-colors font-semibold">Remember Me</span>
          </label>
          
          <Link to="/auth/forgot-password" className="text-emerald-400 hover:text-emerald-300 font-bold transition-colors underline-slide">
            Forgot password?
          </Link>
        </motion.div>

        {/* 58px Height Gradient button with coordinate click ripple */}
        <motion.button 
          variants={itemVariants}
          whileHover="hover"
          whileTap={{ scale: 0.98 }}
          type="submit" 
          onClick={handleButtonClick}
          disabled={isLoading || authStatus === 'success'}
          className="w-full relative mt-3 h-[56px] gradient-btn text-black font-extrabold text-[15px] rounded-2xl flex items-center justify-center space-x-2.5 disabled:opacity-50 overflow-hidden shadow-lg"
        >
          <motion.div
            animate={{
              x: ['-100%', '200%']
            }}
            transition={{
              repeat: Infinity,
              duration: 3.5,
              ease: "linear"
            }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none z-0"
          />

          {ripples.map((ripple) => (
            <span
              key={ripple.id}
              className="absolute bg-white/45 rounded-full pointer-events-none animate-ripple z-0"
              style={{
                left: ripple.x,
                top: ripple.y,
                transform: 'translate(-50%, -50%)',
              }}
            />
          ))}

          {isLoading || authStatus === 'success' ? (
            <motion.span initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex items-center space-x-2 relative z-10">
              {authStatus === 'success' ? (
                <motion.svg
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.3 }}
                  className="h-5 w-5 text-black stroke-[3.5]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                >
                  <polyline points="20 6 9 17 4 12" />
                </motion.svg>
              ) : (
                <div className="h-5 w-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
              )}
              <span>{authStatus === 'success' ? 'Authenticated' : 'Verifying Credentials...'}</span>
            </motion.span>
          ) : authStatus === 'error' ? (
            <span className="flex items-center space-x-2 relative z-10">
              <AlertCircle className="h-5 w-5 text-black" />
              <span>Retry Sign In</span>
            </span>
          ) : (
            <span className="flex items-center space-x-2 relative z-10">
              <span>Sign In to ERP</span>
              <motion.span
                variants={{
                  hover: { x: 4 }
                }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <ArrowRight className="h-4.5 w-4.5 text-black stroke-[2.5]" />
              </motion.span>
            </span>
          )}
        </motion.button>
      </form>

      {/* Social Divider */}
      <motion.div 
        variants={itemVariants}
        className="relative my-4"
      >
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-white/5" />
        </div>
        <div className="relative flex justify-center text-[10px] uppercase">
          <span className="bg-[#14181E] px-3.5 text-[#94A3B8] tracking-[0.2em] font-bold rounded-full border border-white/5 py-0.5">Enterprise SSO</span>
        </div>
      </motion.div>

      {/* Glass SSO Buttons */}
      <motion.div 
        variants={itemVariants}
        className="grid grid-cols-3 gap-3.5"
      >
        {/* Google */}
        <motion.button
          whileHover="hover"
          whileTap={{ scale: 0.97 }}
          type="button"
          onClick={() => handleSocialLogin('google')}
          disabled={socialLoading !== null}
          className="flex flex-col items-center justify-center py-4 px-3 bg-white/[0.02] hover:bg-white/[0.06] border border-white/[0.08] rounded-2xl transition-all disabled:opacity-50 group relative overflow-hidden"
          variants={socialButtonVariants}
        >
          {socialLoading === 'google' ? (
            <div className="h-5 w-5 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
          ) : (
            <motion.svg 
              variants={socialIconVariants}
              transition={{ duration: 0.2 }}
              className="h-5 w-5 text-[#ea4335]" 
              viewBox="0 0 24 24" 
              fill="currentColor"
            >
              <path d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.136 4.114A5.875 5.875 0 0 1 8.1 12.657a5.875 5.875 0 0 1 5.891-5.857c1.474 0 2.803.543 3.823 1.437l3.12-3.12A9.9 9.9 0 0 0 13.99 2.114c-5.503 0-9.98 4.478-9.98 9.98s4.477 9.98 9.98 9.98c5.297 0 9.805-3.868 9.805-9.98 0-.583-.051-1.123-.154-1.646l-.008-.163H12.24Z" />
            </motion.svg>
          )}
          <span className="text-[11px] text-[#94A3B8] mt-2 font-bold group-hover:text-[#F8FAFC] transition-colors tracking-wide">Google</span>
        </motion.button>

        {/* GitHub */}
        <motion.button
          whileHover="hover"
          whileTap={{ scale: 0.97 }}
          type="button"
          onClick={() => handleSocialLogin('github')}
          disabled={socialLoading !== null}
          className="flex flex-col items-center justify-center py-4 px-3 bg-white/[0.02] hover:bg-white/[0.06] border border-white/[0.08] rounded-2xl transition-all disabled:opacity-50 group relative overflow-hidden"
          variants={socialButtonVariants}
        >
          {socialLoading === 'github' ? (
            <div className="h-5 w-5 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
          ) : (
            <motion.svg 
              variants={socialIconVariants}
              transition={{ duration: 0.2 }}
              className="h-5 w-5 text-white" 
              viewBox="0 0 24 24" 
              fill="currentColor"
            >
              <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.138 20.161 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
            </motion.svg>
          )}
          <span className="text-[11px] text-[#94A3B8] mt-2 font-bold group-hover:text-[#F8FAFC] transition-colors tracking-wide">GitHub</span>
        </motion.button>

        {/* LinkedIn */}
        <motion.button
          whileHover="hover"
          whileTap={{ scale: 0.97 }}
          type="button"
          onClick={() => handleSocialLogin('linkedin')}
          disabled={socialLoading !== null}
          className="flex flex-col items-center justify-center py-4 px-3 bg-white/[0.02] hover:bg-white/[0.06] border border-white/[0.08] rounded-2xl transition-all disabled:opacity-50 group relative overflow-hidden"
          variants={socialButtonVariants}
        >
          {socialLoading === 'linkedin' ? (
            <div className="h-5 w-5 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
          ) : (
            <motion.svg 
              variants={socialIconVariants}
              transition={{ duration: 0.2 }}
              className="h-5 w-5 text-[#0077b5]" 
              viewBox="0 0 24 24" 
              fill="currentColor"
            >
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </motion.svg>
          )}
          <span className="text-[11px] text-[#94A3B8] mt-2 font-bold group-hover:text-[#F8FAFC] transition-colors tracking-wide">LinkedIn</span>
        </motion.button>
      </motion.div>

      {/* Contact Admin Link */}
      <motion.div 
        variants={itemVariants}
        className="pt-4 text-center border-t border-white/5 text-[13.5px] text-[#94A3B8]"
      >
        Need an account?{' '}
        <Link to="/auth/register" className="text-emerald-400 hover:text-emerald-300 font-bold transition-colors underline-slide">
          Contact your college administrator
        </Link>
      </motion.div>

      {/* OAuth Configuration Alert Modal */}
      <AnimatePresence>
        {oauthModal?.isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOauthModal(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            
            <motion.div 
              initial={{ scale: 0.95, y: 15, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 15, opacity: 0 }}
              className="relative w-full max-w-sm bg-[#171D26] border border-[rgba(255,255,255,0.05)] rounded-[28px] p-6 shadow-2xl z-10 text-center select-none"
            >
              <button 
                type="button" 
                onClick={() => setOauthModal(null)}
                className="absolute top-4 right-4 text-zinc-500 hover:text-zinc-300 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mx-auto h-12 w-12 rounded-full bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20 mb-4">
                <AlertCircle className="h-6 w-6 text-[#10B981] animate-pulse" />
              </div>

              <h3 className="text-lg font-bold text-[#F8FAFC] mb-2 leading-snug">
                This provider is currently unavailable.
              </h3>
              
              <p className="text-xs text-[#94A3B8] leading-relaxed mb-5">
                Authentication with {oauthModal.provider.charAt(0).toUpperCase() + oauthModal.provider.slice(1)} is currently offline. Please sign in with your college credentials instead.
              </p>

              <Button 
                onClick={() => setOauthModal(null)}
                className="w-full bg-[#0F131A] hover:bg-[#0F131A]/85 text-white border-white/5 hover:border-white/10 font-semibold"
              >
                Return to Login
              </Button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </motion.div>
  );
};
export default Login;
