
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { LoginForm } from '@/components/LoginForm';
import { SignupForm } from '@/components/SignupForm';
import { AdminSignupForm } from '@/components/AdminSignupForm';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SiteHeader from "@/components/SiteHeader";
import { PasswordRecoveryForm } from '@/components/PasswordRecoveryForm';

const Auth = () => {
  const { session, userRole, loading } = useAuth();
  const navigate = useNavigate();
  const [userTab, setUserTab] = useState('signin');
  const [adminTab, setAdminTab] = useState('login');

  useEffect(() => {
    if (session && !loading) {
      navigate(userRole === 'admin' ? '/admin' : '/', { replace: true });
    }
  }, [session, userRole, loading, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50/80 to-purple-100/60 dark:from-slate-900 dark:via-purple-900/50 dark:to-indigo-950">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="mb-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-700 dark:text-blue-300">
            Account access
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
            Sign in or create an account
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">
            Choose the appropriate section below. Administrator access is separate from customer accounts.
          </p>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-2">
          <section className="glass rounded-3xl border border-white/50 p-4 shadow-xl sm:p-6 dark:border-white/10">
            <div className="mb-4 px-2 pt-2">
              <h2 className="text-xl font-semibold text-slate-950 dark:text-white">Customer &amp; client accounts</h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Sign in to your account or create a new one.
              </p>
            </div>
            <Tabs value={userTab} onValueChange={setUserTab} className="w-full">
              {userTab !== 'recovery' && (
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="signin">Sign In</TabsTrigger>
                  <TabsTrigger value="signup">Sign Up</TabsTrigger>
                </TabsList>
              )}
              <TabsContent value="signin">
                <LoginForm onForgotPassword={() => setUserTab('recovery')} />
              </TabsContent>
              <TabsContent value="signup">
                <SignupForm />
              </TabsContent>
              <TabsContent value="recovery">
                <PasswordRecoveryForm onBackToLogin={() => setUserTab('signin')} />
              </TabsContent>
            </Tabs>
          </section>

          <section className="glass rounded-3xl border border-blue-200/70 bg-blue-50/30 p-4 shadow-xl sm:p-6 dark:border-blue-300/15 dark:bg-blue-950/20">
            <div className="mb-4 px-2 pt-2">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-300">
                Restricted access
              </p>
              <h2 className="mt-1 text-xl font-semibold text-slate-950 dark:text-white">Administrator access</h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                For authorized administrators managing Fixmation website content.
              </p>
            </div>
            <Tabs value={adminTab} onValueChange={setAdminTab} className="w-full">
              {adminTab !== 'recovery' && (
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="login">Admin Login</TabsTrigger>
                  <TabsTrigger value="signup">Create Admin</TabsTrigger>
                </TabsList>
              )}
              <TabsContent value="login">
                <LoginForm adminOnly onForgotPassword={() => setAdminTab('recovery')} />
              </TabsContent>
              <TabsContent value="signup">
                <AdminSignupForm
                  onAdminCreated={() => setAdminTab('login')}
                  onSwitchToLogin={() => setAdminTab('login')}
                />
              </TabsContent>
              <TabsContent value="recovery">
                <PasswordRecoveryForm onBackToLogin={() => setAdminTab('login')} />
              </TabsContent>
            </Tabs>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Auth;
