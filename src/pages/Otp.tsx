import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Navigate } from 'react-router-dom';
import { Loader2, ArrowLeft } from 'lucide-react';
import type { AppDispatch, RootState } from '../redux/store';
import { verifyOTP } from '../redux/thunks/authThunks';
import toast from 'react-hot-toast';
import { clearAuth } from '../redux/slices/authSlice';
import bgImage from '../assets/bg.png';

interface OtpForm {
  otp: string;
}

const Otp = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<OtpForm>();
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const {
  user,
  isNewUser,
  otpLoading,
  error,
  verificationId
} = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    if (user) {
      if (isNewUser) {
        navigate('/register');
      } else {
        navigate('/');
      }
    }
  }, [user, isNewUser, navigate]);

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  if (!verificationId) {
  return <Navigate to="/login" replace />;
}

  const onSubmit = async (data: OtpForm) => {
    await dispatch(verifyOTP(data.otp));
  };

  const handleBack = () => {
    dispatch(clearAuth());
    navigate('/login');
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
              Secure & <br /> Fast Access.
            </h1>
            <p className="text-white/90 text-lg max-w-md leading-relaxed font-light">
              We employ bank-level encryption to ensure your data and identity remain completely protected.
            </p>
          </div>
        </div>
      </div>

      {/* Right Panel - Form Side */}
      <div className="w-full lg:w-6/12 flex items-center justify-center p-8 sm:p-12 lg:p-24 relative bg-white">
        <button 
          onClick={handleBack}
          className="absolute top-8 left-8 sm:top-12 sm:left-12 flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors font-medium group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back
        </button>

        <div className="w-full max-w-[400px]">
          
          <div className="mb-10 mt-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-3 tracking-tight">Enter OTP</h2>
            <p className="text-gray-500">We've sent a 6-digit verification code to your phone</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            <div>
              <input
                type="text"
                maxLength={6}
                className={`premium-input text-center text-3xl tracking-[0.5em] font-medium py-5 ${errors.otp ? '!border-red-500 !focus:ring-red-500/10' : ''}`}
                placeholder="••••••"
                {...register('otp', {
                  required: 'OTP is required',
                  pattern: {
                    value: /^[0-9]{6}$/,
                    message: 'Enter a valid 6-digit OTP'
                  }
                })}
                disabled={otpLoading}
              />
              {errors.otp && (
                <p className="mt-3 text-sm text-red-500 text-center font-medium">
                  {errors.otp.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={otpLoading}
              className="premium-button"
            >
              {otpLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                'Verify & Proceed'
              )}
            </button>
          </form>

          <div className="mt-8 text-center">
             <button className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">
               Didn't receive the code? Resend
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Otp;
