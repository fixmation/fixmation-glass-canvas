
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

const formSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

type LoginFormProps = {
  onForgotPassword: () => void;
  adminOnly?: boolean;
};

export function LoginForm({ onForgotPassword, adminOnly = false }: LoginFormProps) {
  const navigate = useNavigate();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: values.email,
      password: values.password,
    });

    if (error) {
      toast.error(error.message);
      return;
    }

    if (adminOnly) {
      const { data: roles, error: roleError } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', data.user.id);

      if (roleError) {
        await supabase.auth.signOut();
        toast.error(`Could not verify administrator access: ${roleError.message}`);
        return;
      }

      if (!roles.some((role) => role.role === 'admin')) {
        await supabase.auth.signOut();
        toast.error('This account does not have administrator access.');
        return;
      }

      toast.success('Administrator signed in successfully!');
      navigate('/admin');
      return;
    }

    toast.success('Signed in successfully!');
    navigate('/');
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{adminOnly ? 'Admin Login' : 'Sign In'}</CardTitle>
        <CardDescription>
          {adminOnly
            ? 'Sign in with an administrator account to manage the Fixmation website.'
            : 'Enter your credentials to access your account.'}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="you@example.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input type="password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting
                ? 'Signing In...'
                : adminOnly
                  ? 'Admin Log In'
                  : 'Sign In'}
            </Button>
          </form>
        </Form>
        <div className="mt-4 text-center text-sm">
          <Button variant="link" onClick={onForgotPassword} className="px-0 font-normal">
            Forgot your password?
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
