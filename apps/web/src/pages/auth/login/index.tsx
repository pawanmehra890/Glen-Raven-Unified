import { useState } from 'react';
import { useWebLogin } from '@glen-raven/shared';
import toast from 'react-hot-toast';
import { Button } from '@/components/ui/button';
import loginBg from '@/assets/images/login-bg.svg';
import logo from '@/assets/images/logo.png';
import { Check } from 'lucide-react';
import { LockIcon, MailIcon, UnlockIcon } from '@/assets/icons';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Link, useNavigate } from 'react-router';

const Login = () => {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const navigate = useNavigate();

  const { register, handleSubmit, errors, isSubmitting, agreeValue, setValue } =
    useWebLogin({
      isWeb: true,
      onSuccess: (response: { user: { firstName: string } }) => {
        toast.success(`Welcome back, ${response.user.firstName}!`);
        console.log('Login successful:', response);
        navigate('/');
      },
      onError: (error: unknown) => {
        const errorMessage =
          error instanceof Error
            ? error.message
            : 'Login failed. Please try again.';
        toast.error(errorMessage);
        console.error('Login failed:', error);
      },
    });

  return (
    <div className="h-screen w-screen flex items-stretch bg-background">
      <div className="flex-1 flex bg-background overflow-hidden relative">
        {/* Background image covering entire container - on top */}
        <img
          src={loginBg}
          alt="Decorative background"
          className="hidden lg:block absolute top-20 left-0 bottom-0 h-[120%] w-[60%] object-cover z-20 pointer-events-none"
        />

        {/* Left decorative panel */}
        <div className="lg:flex w-1/2 p-8 items-center justify-center hidden relative z-10">
          <div className="relative w-full h-full bg-overlay rounded-3xl overflow-hidden backdrop-blur-sm"></div>
        </div>

        {/* Right form panel */}
        <div className="w-full lg:w-1/2 p-16 flex flex-col justify-center h-full relative z-30 bg-white md:bg-transparent">
          <div className="max-w-xl mx-auto w-full">
            <img src={logo} alt="Trivantage" className="mx-auto mb-6 h-14" />
            <h1 className="text-[32px] leading-12 font-bold font-sans text-black mb-2">
              Welcome Back!
            </h1>
            <p className="text-[16px] leading-7 font-medium font-sans text-login-subtitle mb-6">
              Enter your email address and we'll send you a secure login link
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="LoginID" className="block mb-2">
                  Email or Username
                </Label>
                <Input
                  id="LoginID"
                  type="text"
                  placeholder="Enter your login ID"
                  {...register('LoginID')}
                  icon={<MailIcon />}
                  iconPosition="right"
                  className="w-full rounded-lg h-12"
                />
                {errors.LoginID && (
                  <p className="text-sm text-destructive-foreground mt-1">
                    {errors.LoginID.message}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="Password" className="block mb-2">
                  Password
                </Label>
                <Input
                  id="Password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="*************"
                  {...register('Password')}
                  icon={showPassword ? <UnlockIcon /> : <LockIcon />}
                  iconPosition="right"
                  onIconClick={() => setShowPassword(s => !s)}
                  className="w-full rounded-lg h-12"
                />
                {errors.Password && (
                  <p className="text-sm text-destructive-foreground mt-1">
                    {errors.Password.message}
                  </p>
                )}
              </div>

              <div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="relative flex items-center">
                    <Checkbox
                      id="agree"
                      checked={agreeValue}
                      onCheckedChange={checked => setValue('agree', !!checked)}
                    />

                    {agreeValue && (
                      <span className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center">
                        <Check color="white" size={14} strokeWidth={2} />
                      </span>
                    )}
                  </div>
                  <Label htmlFor="agree" className="block">
                    I agree the{' '}
                    <Link
                      to={'#'}
                      className="text-tertiary hover:text-tertiary/80 transition-colors"
                    >
                      Terms of Service
                    </Link>{' '}
                    and{' '}
                    <Link
                      to={'#'}
                      className="text-tertiary hover:text-tertiary/80 transition-colors"
                    >
                      Privacy Policy
                    </Link>
                  </Label>
                </div>
                {errors.agree && (
                  <p className="text-sm text-destructive-foreground mt-1">
                    {errors.agree.message}
                  </p>
                )}
              </div>

              <div>
                <Button
                  type="submit"
                  variant="tertiary"
                  size="lg"
                  className="w-full h-12 cursor-pointer"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Logging in...' : 'Login'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
