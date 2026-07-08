import { Link } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';

export const Register = () => {
  return (
    <div className="space-y-6 text-center select-none p-4">
      <div className="mx-auto h-12 w-12 rounded-full bg-amber-500/10 flex items-center justify-center border border-amber-500/20">
        <ShieldAlert className="h-6 w-6 text-amber-500 animate-pulse" />
      </div>
      
      <div className="space-y-2">
        <h2 className="text-2xl font-extrabold tracking-tight text-foreground">Registration Disabled</h2>
        <p className="text-xs text-muted-foreground leading-relaxed max-w-sm mx-auto">
          Public registration is restricted. Student, Faculty, and Admin accounts must be created and provisioned by the College Administration.
        </p>
      </div>

      <div className="bg-[#09090b]/80 border border-white/5 rounded-xl p-5 shadow-lg shadow-black/40">
        <p className="text-sm font-semibold text-amber-400">
          Need an account? Contact your college administrator.
        </p>
        <div className="text-[10px] text-muted-foreground mt-3 space-y-1">
          <p>Academic Office: <span className="text-primary">academics@college.edu</span></p>
          <p>Registrar: <span className="text-primary">registrar@college.edu</span></p>
        </div>
      </div>

      <div className="text-sm text-center text-muted-foreground">
        Already have an account?{' '}
        <Link to="/auth/login" className="text-primary hover:underline font-medium">
          Sign In
        </Link>
      </div>
    </div>
  );
};
export default Register;
