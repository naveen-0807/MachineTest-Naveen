import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import type { AppDispatch, RootState } from '../redux/store';
import { registerUser } from '../redux/thunks/authThunks';
import toast from 'react-hot-toast';
import bgImage from '../assets/bg.png';

interface RegistrationForm {
  displayName: string;
  email: string;
}

const Registration = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<RegistrationForm>();
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const {
  user,
  isNewUser,
  registerLoading,
  error
} = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    if (user && !isNewUser) {
      navigate('/');
    }
  }, [user, isNewUser, navigate]);

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  const onSubmit = async (data: RegistrationForm) => {
    await dispatch(registerUser(data));
  };

  return (
    <div className="min-h-screen flex w-full bg-white">
      {/* Left Panel - HD Image Background */}
      <div className="hidden lg:flex w-6/12 relative">
        <div className="absolute inset-0 bg-black/10 z-10"></div>
        <img 
          src={bgImage} 
          alt="Modern Workspace" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 flex flex-col justify-between p-12 h-full text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center border border-white/30">
              <div className="w-5 h-5 bg-white rounded-sm rotate-45"></div>
            </div>
            <span className="text-white text-xl font-bold tracking-wide drop-shadow-md">Total<span className="font-light">X</span></span>
          </div>
          
          <div className="mb-12 drop-shadow-lg">
            <h1 className="text-5xl font-bold text-white leading-[1.1] tracking-tight mb-4">
              Complete your <br /> Profile.
            </h1>
            <p className="text-white/90 text-lg max-w-md leading-relaxed font-light">
              Just a few more details to personalize your workspace and unlock full access.
            </p>
          </div>
        </div>
      </div>

      {/* Right Panel - Form Side */}
      <div className="w-full lg:w-6/12 flex items-center justify-center p-8 sm:p-12 lg:p-24 relative bg-white">
        <div className="w-full max-w-[400px]">
          
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-3 tracking-tight">Onboarding</h2>
            <p className="text-gray-500">Please provide your details to continue</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                className={`premium-input ${errors.displayName ? '!border-red-500 !focus:ring-red-500/10' : ''}`}
                placeholder="John Doe"
                {...register('displayName', {
                  required: 'Full name is required',
                  minLength: {
                    value: 3,
                    message: 'Name must be at least 3 characters'
                  }
                })}
                disabled={registerLoading}
              />
              {errors.displayName && (
                <p className="mt-2 text-sm text-red-500 font-medium">
                  {errors.displayName.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                className={`premium-input ${errors.email ? '!border-red-500 !focus:ring-red-500/10' : ''}`}
                placeholder="john@example.com"
                {...register('email', {
                  required: 'Email is required',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Invalid email address'
                  }
                })}
                disabled={registerLoading}
              />
              {errors.email && (
                <p className="mt-2 text-sm text-red-500 font-medium">
                  {errors.email.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={registerLoading}
              className="premium-button mt-4"
            >
              {registerLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                'Complete Setup'
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Registration;
