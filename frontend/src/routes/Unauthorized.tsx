import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';

export const Unauthorized = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-6 select-none">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-6 max-w-md border rounded-2xl p-8 bg-card shadow-xl"
      >
        <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-amber-500/10 text-amber-500 mb-2">
          <ShieldAlert className="h-10 w-10" />
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight">403 - Access Denied</h1>
        <p className="text-muted-foreground text-sm leading-relaxed">
          You do not have the required permissions to view this resource. Institutional controls restrict this page to administrators only.
        </p>
        <div className="flex gap-3 justify-center pt-2">
          <Button onClick={() => navigate(-1)} variant="outline">
            Go Back
          </Button>
          <Button onClick={() => navigate('/dashboard')} variant="primary">
            Back to Dashboard
          </Button>
        </div>
      </motion.div>
    </div>
  );
};
export default Unauthorized;
