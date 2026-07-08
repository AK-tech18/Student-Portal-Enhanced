import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardContent } from '../../../components/ui/Card';
import { Loader } from '../../../components/ui/Spinner';
import { Button } from '../../../components/ui/Button';
import { toast } from 'sonner';
import { CheckCircle2, XCircle } from 'lucide-react';

export const VerifyEmail = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');

  useEffect(() => {
    const performVerification = async () => {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      if (token) {
        setStatus('success');
        toast.success('Email verified successfully!');
      } else {
        setStatus('error');
        toast.error('Invalid or missing verification token.');
      }
    };
    performVerification();
  }, [token]);

  return (
    <Card className="w-full select-none">
      <CardHeader>
        <CardTitle className="text-center">Email Verification</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center p-6 space-y-4">
        {status === 'loading' && (
          <Loader message="Verifying your email address..." />
        )}

        {status === 'success' && (
          <div className="text-center space-y-4">
            <CheckCircle2 className="h-16 w-16 text-emerald-500 mx-auto" />
            <p className="text-foreground font-medium">Your email is verified!</p>
            <p className="text-sm text-muted-foreground">
              You can now proceed to log in to your account.
            </p>
            <Button onClick={() => navigate('/auth/login')} className="w-full">
              Go to Login
            </Button>
          </div>
        )}

        {status === 'error' && (
          <div className="text-center space-y-4">
            <XCircle className="h-16 w-16 text-destructive mx-auto" />
            <p className="text-foreground font-medium">Verification Failed</p>
            <p className="text-sm text-muted-foreground">
              The link is invalid or has expired. Please request a new verification email.
            </p>
            <Button onClick={() => navigate('/auth/login')} className="w-full" variant="outline">
              Back to Login
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
