import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useStudentProfile, useUpdateProfileMutation } from '../../../hooks/useStudentData';
import { Card, CardHeader, CardContent } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Spinner } from '../../../components/ui/Spinner';
import { Avatar } from '../../../components/ui/Avatar';
import { toast } from 'sonner';
import { User, Mail, School, Book, Award, Calendar, Settings, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const profileSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  bio: z.string().optional(),
  university: z.string().min(1, 'University name is required'),
  section: z.string().min(1, 'Section is required'),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

export const StudentProfile = () => {
  const { data: profile, isLoading, error } = useStudentProfile();
  const updateProfileMutation = useUpdateProfileMutation();
  const [isEditing, setIsEditing] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    values: profile ? {
      firstName: profile.user?.firstName || '',
      lastName: profile.user?.lastName || '',
      bio: profile.bio || '',
      university: profile.university || '',
      section: profile.section || '',
    } : undefined
  });

  const onSubmit = async (data: ProfileFormValues) => {
    try {
      await updateProfileMutation.mutateAsync({
        ...profile,
        bio: data.bio,
        university: data.university,
        section: data.section,
        user: {
          ...profile.user,
          firstName: data.firstName,
          lastName: data.lastName,
        }
      });
      toast.success('Profile updated successfully!');
      setIsEditing(false);
    } catch (err: any) {
      toast.error(err.message || 'Failed to update profile');
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Spinner size="lg" className="text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 border border-destructive/20 bg-destructive/5 rounded-2xl text-center space-y-4 max-w-md mx-auto my-12">
        <User className="h-12 w-12 text-destructive mx-auto" />
        <h3 className="text-lg font-bold text-destructive">Failed to Load Profile</h3>
        <p className="text-muted-foreground text-xs leading-relaxed">
          An error occurred while loading your profile settings. Check your connection or try again.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[1400px] mx-auto space-y-8 select-none pb-12">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-border/40 pb-6">
        <div className="space-y-2">
          <h2 className="text-[34px] font-bold tracking-tight text-foreground flex items-center space-x-3">
            <Settings className="h-8 w-8 text-primary" />
            <span>Profile & Settings</span>
          </h2>
          <p className="text-[17px] text-muted-foreground">Manage your student registry records, bio description, and system preferences</p>
        </div>
      </div>

      <Card className="overflow-hidden bg-card border-border shadow-premium-lg">
        {/* Vercel-style Banner Header */}
        <div className="h-40 w-full bg-gradient-to-r from-primary/15 via-indigo-500/5 to-transparent relative border-b border-border/40" />

        <CardHeader className="relative pb-0 pt-0 px-8 sm:px-10">
          <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-6 -mt-16 mb-8 w-full">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 w-full lg:w-auto">
              <Avatar fallback={profile?.user?.firstName || 'User'} size="lg" className="h-32 w-32 border-4 border-background bg-card rounded-2xl shadow-premium shrink-0" />
              
              <div className="flex-1 text-center sm:text-left space-y-2 pt-20 sm:pt-22 min-w-0">
                <h2 className="text-[30px] font-bold text-foreground truncate">
                  {profile?.user?.firstName} {profile?.user?.lastName}
                </h2>
                <p className="text-muted-foreground text-[16px] leading-relaxed max-w-2xl line-clamp-3">
                  {profile?.bio || 'No academic bio summary configured yet. Click edit below to add one.'}
                </p>
              </div>
            </div>
            
            <div className="flex flex-wrap items-center justify-center sm:justify-start lg:justify-end gap-6 pt-6 lg:pt-22 select-none w-full lg:w-auto shrink-0">
              <div className="flex items-center space-x-1.5 text-[14px] uppercase font-semibold text-muted-foreground bg-secondary/80 border border-border px-4 py-2 rounded-xl shadow-sm">
                <Sparkles className="h-4.5 w-4.5 text-amber-400 fill-amber-400 mr-1 animate-pulse" />
                <span>Verified Student Account</span>
              </div>
              <Button onClick={() => setIsEditing(!isEditing)} variant={isEditing ? 'outline' : 'primary'} className="h-[52px] px-6 text-[15px] rounded-xl font-semibold">
                {isEditing ? 'Cancel Edit' : 'Edit Profile'}
              </Button>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="px-8 sm:px-10 pb-10">
          {isEditing ? (
            <motion.form
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-6 pt-6 border-t border-border/40"
            >
              <div className="grid grid-cols-2 gap-6">
                <Input label="First Name" error={errors.firstName?.message} {...register('firstName')} />
                <Input label="Last Name" error={errors.lastName?.message} {...register('lastName')} />
              </div>
              <Input label="Bio Summary" error={errors.bio?.message} {...register('bio')} />
              <Input label="University Name" error={errors.university?.message} {...register('university')} />
              <Input label="Section / Class Group" error={errors.section?.message} {...register('section')} />
              
              <Button type="submit" loading={updateProfileMutation.isPending} className="w-full text-[16px] font-semibold rounded-xl h-[52px] mt-4">
                Apply Modifications
              </Button>
            </motion.form>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-border/40">
              
              <div className="flex items-center space-x-4 bg-secondary/50 border border-border/60 rounded-xl p-5 shadow-sm hover:border-primary/20 transition-all duration-200">
                <User className="h-6 w-6 text-primary shrink-0" />
                <div>
                  <p className="text-[13px] text-muted-foreground/70 uppercase font-bold tracking-wider">Registration Roll No</p>
                  <p className="font-semibold text-base text-foreground mt-1">{profile?.rollNumber || 'N/A'}</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 bg-secondary/50 border border-border/60 rounded-xl p-5 shadow-sm hover:border-primary/20 transition-all duration-200">
                <Mail className="h-6 w-6 text-primary shrink-0" />
                <div>
                  <p className="text-[13px] text-muted-foreground/70 uppercase font-bold tracking-wider">University Email</p>
                  <p className="font-semibold text-base text-foreground mt-1 truncate max-w-[220px]">{profile?.user?.email || 'N/A'}</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 bg-secondary/50 border border-border/60 rounded-xl p-5 shadow-sm hover:border-primary/20 transition-all duration-200">
                <School className="h-6 w-6 text-primary shrink-0" />
                <div>
                  <p className="text-[13px] text-muted-foreground/70 uppercase font-bold tracking-wider">Affiliated Institution</p>
                  <p className="font-semibold text-base text-foreground mt-1">{profile?.university || 'State Technical University'}</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 bg-secondary/50 border border-border/60 rounded-xl p-5 shadow-sm hover:border-primary/20 transition-all duration-200">
                <Book className="h-6 w-6 text-primary shrink-0" />
                <div>
                  <p className="text-[13px] text-muted-foreground/70 uppercase font-bold tracking-wider">Major Department</p>
                  <p className="font-semibold text-base text-foreground mt-1">{profile?.department || 'Computer Science & Engineering'}</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 bg-secondary/50 border border-border/60 rounded-xl p-5 shadow-sm hover:border-primary/20 transition-all duration-200">
                <Award className="h-6 w-6 text-primary shrink-0" />
                <div>
                  <p className="text-[13px] text-muted-foreground/70 uppercase font-bold tracking-wider">Current Term & Section</p>
                  <p className="font-semibold text-base text-foreground mt-1">Semester {profile?.semester || 6} • Section {profile?.section || 'A'}</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 bg-secondary/50 border border-border/60 rounded-xl p-5 shadow-sm hover:border-primary/20 transition-all duration-200">
                <Calendar className="h-6 w-6 text-primary shrink-0" />
                <div>
                  <p className="text-[13px] text-muted-foreground/70 uppercase font-bold tracking-wider">Enrollment Batch</p>
                  <p className="font-semibold text-base text-foreground mt-1">{profile?.batch || '2022-2026'}</p>
                </div>
              </div>

            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
