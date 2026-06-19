import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Loader2, ArrowRight } from 'lucide-react';
import type { AppDispatch, RootState } from '../redux/store';
import { sendOTP } from '../redux/thunks/authThunks';
import toast from 'react-hot-toast';
import bgImage from '../assets/bg.png';
import { auth } from '../firebase/config';

interface LoginForm {
  phone: string;
}

const Login = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<LoginForm>();
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { otpLoading, error, verificationId } = useSelector(
  (state: RootState) => state.auth
);

  useEffect(() => {
    if (verificationId) {
      navigate('/otp');
    }
  }, [verificationId, navigate]);

   useEffect(() => {
  const unsubscribe = auth.onAuthStateChanged((user) => {
    if (user) {
      navigate('/');
    }
  });

  return () => unsubscribe();
}, [navigate]);

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  const { user } = useSelector((state: RootState) => state.auth);

const onSubmit = async (data: LoginForm) => {
  const formattedPhone = data.phone.startsWith('+')
    ? data.phone
    : `+91${data.phone}`;

  if (user?.uid) {
    navigate('/');
    return;
  }

  dispatch(sendOTP(formattedPhone));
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
            <h1 className="text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight mb-4">
              A Better Way <br /> To Work.
            </h1>
            <p className="text-white/90 text-lg max-w-md leading-relaxed font-light">
              Join the modern workspace tailored for efficiency, elegance, and extreme performance.
            </p>
          </div>
        </div>
      </div>

      {/* Right Panel - Form Side (White Theme) */}
      <div className="w-full lg:w-6/12 flex items-center justify-center p-8 sm:p-12 lg:p-24 relative bg-white">
        <div className="w-full max-w-[400px]">
          
          {/* Mobile Logo */}
          <div className="flex lg:hidden items-center gap-3 mb-12">
            <div className="w-10 h-10 bg-primary-900 rounded-xl flex items-center justify-center shadow-lg">
              <div className="w-5 h-5 bg-white rounded-sm rotate-45"></div>
            </div>
            <span className="text-primary-900 text-xl font-bold tracking-wide">Total<span className="text-gray-500 font-light">X</span></span>
          </div>

          <div className="mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-3 tracking-tight">Welcome back</h2>
            <p className="text-gray-500">Sign in with your mobile number to continue</p>
          </div>



          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Mobile Number
              </label>
              <div className="flex">
                <div className="flex-shrink-0 flex items-center justify-center w-14 bg-gray-50 border border-gray-200 border-r-0 rounded-l-xl text-gray-500 font-medium">
                  +91
                </div>
                <input
                  type="tel"
                  className={`premium-input rounded-l-none ${errors.phone ? '!border-red-500 !focus:ring-red-500/10' : ''}`}
                  placeholder="98765 43210"
                  {...register('phone', {
                    required: 'Phone number is required',
                    pattern: {
                      value: /^[0-9]{10}$/,
                      message: 'Enter a valid 10-digit number'
                    }
                  })}
                  disabled={otpLoading}
                />
              </div>
              {errors.phone && (
                <p className="mt-2 text-sm text-red-500 flex items-center font-medium">
                  {errors.phone.message}
                </p>
              )}
            </div>

            

            <button
              type="submit"
              disabled={otpLoading}
              className="premium-button group"
            >
              {otpLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <span className="flex items-center gap-2">
                  Continue securely
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              )}
            </button>
          </form>
          
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500">
              By continuing, you agree to our <a href="#" className="text-gray-900 font-medium hover:underline">Terms of Service</a> and <a href="#" className="text-gray-900 font-medium hover:underline">Privacy Policy</a>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
