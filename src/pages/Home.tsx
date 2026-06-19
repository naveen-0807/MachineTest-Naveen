import { useDispatch, useSelector } from 'react-redux';
import { LogOut, User as UserIcon, Phone, Mail, Grid, Settings, Bell, Search, Menu } from 'lucide-react';
import type { AppDispatch, RootState } from '../redux/store';
import { logoutUser } from '../redux/thunks/authThunks';

const Home = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);

  const handleLogout = () => {
    dispatch(logoutUser());
  };

  return (
    <div className="min-h-screen bg-[#fafafa] flex overflow-hidden">
      
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex w-64 flex-col bg-white border-r border-gray-100 h-screen sticky top-0">
        <div className="p-6 flex items-center gap-3 border-b border-gray-100">
          <div className="w-8 h-8 bg-primary-900 rounded-lg flex items-center justify-center shadow-md">
            <div className="w-3.5 h-3.5 bg-white rounded-sm rotate-45"></div>
          </div>
          <span className="text-primary-900 text-lg font-bold tracking-wide">Total<span className="text-gray-400 font-light">X</span></span>
        </div>
        
        <div className="flex-1 py-6 px-4 space-y-1">
          <div className="px-3 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Main Menu</div>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 bg-gray-50 text-primary-900 font-medium rounded-xl">
            <Grid className="w-5 h-5 text-accent-500" />
            Dashboard
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 text-gray-500 hover:bg-gray-50 hover:text-primary-900 font-medium rounded-xl transition-colors">
            <UserIcon className="w-5 h-5" />
            Profile
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 text-gray-500 hover:bg-gray-50 hover:text-primary-900 font-medium rounded-xl transition-colors">
            <Settings className="w-5 h-5" />
            Settings
          </button>
        </div>

        <div className="p-4 border-t border-gray-100">
          <div className="premium-card p-4 bg-gradient-to-br from-primary-900 to-black text-white border-none relative overflow-hidden">
             <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 blur-2xl rounded-full"></div>
             <h4 className="font-semibold text-sm mb-1 relative z-10">Pro Plan Active</h4>
             <p className="text-xs text-gray-400 mb-3 relative z-10">Enjoy all premium features</p>
             <button className="text-xs font-medium bg-white/10 hover:bg-white/20 transition-colors w-full py-2 rounded-lg relative z-10">
               View Details
             </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-y-auto">
        
        {/* Top Header */}
        <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50">
          <div className="flex justify-between items-center px-4 sm:px-8 py-4">
            <div className="flex items-center gap-4">
              <button className="lg:hidden p-2 text-gray-500 hover:bg-gray-100 rounded-lg">
                <Menu className="w-5 h-5" />
              </button>
              <div className="hidden sm:flex relative items-center">
                <Search className="w-4 h-4 text-gray-400 absolute left-3" />
                <input 
                  type="text" 
                  placeholder="Search..." 
                  className="pl-9 pr-4 py-2 bg-gray-50 border border-transparent focus:border-gray-200 focus:bg-white rounded-lg text-sm outline-none transition-all w-64"
                />
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
              </button>
              <div className="h-6 w-[1px] bg-gray-200 hidden sm:block"></div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 text-gray-500 hover:text-red-500 font-medium transition-colors text-sm"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Sign out</span>
              </button>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-4 sm:p-8 max-w-7xl mx-auto w-full">
          
          <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
                Welcome back, {user?.displayName?.split(' ')[0] || 'User'}
              </h1>
              <p className="text-gray-500 mt-1">Here's what's happening with your account today.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* User Profile Overview */}
            <div className="lg:col-span-2 space-y-6">
              
              <div className="premium-card p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-center gap-6 mb-8 pb-8 border-b border-gray-100">
                  <div className="w-20 h-20 bg-gradient-to-br from-accent-500 to-blue-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-accent-500/20 text-white font-bold text-3xl">
                    {user?.displayName?.charAt(0)?.toUpperCase() || 'U'}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-1">{user?.displayName}</h2>
                    <div className="flex items-center gap-3 text-sm text-gray-500">
                      <span className="flex items-center gap-1.5 bg-gray-100 px-2.5 py-1 rounded-md text-gray-700 font-medium">
                        Verified Account
                      </span>
                      •
                      <span>Joined {user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'Recently'}</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-gray-50/50 border border-gray-100 hover:border-gray-200 transition-colors">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center">
                        <Phone className="w-4 h-4 text-gray-500" />
                      </div>
                      <span className="text-sm font-semibold text-gray-900">Phone Number</span>
                    </div>
                    <p className="text-gray-600 font-mono text-sm">{user?.phoneNumber}</p>
                  </div>

                  <div className="p-4 rounded-xl bg-gray-50/50 border border-gray-100 hover:border-gray-200 transition-colors">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center">
                        <Mail className="w-4 h-4 text-gray-500" />
                      </div>
                      <span className="text-sm font-semibold text-gray-900">Email Address</span>
                    </div>
                    <p className="text-gray-600 text-sm truncate">{user?.email || 'Not provided'}</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Side Widget */}
            <div className="space-y-6">
              
              <div className="premium-card p-6 bg-primary-900 text-white border-none relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent-500/20 blur-3xl rounded-full"></div>
                <h3 className="text-lg font-bold mb-2">Security Status</h3>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                  Your account is protected by industry-leading security measures.
                </p>
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-400">Authentication</span>
                    <span className="text-green-400 font-medium flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-green-400"></div> Enabled
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-400">Last Login</span>
                    <span className="text-white font-medium">Just now</span>
                  </div>
                </div>
              </div>

              <div className="premium-card p-6">
                <h3 className="font-bold text-gray-900 mb-4">Quick Actions</h3>
                <div className="space-y-2">
                  <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors group">
                    <span className="text-sm font-medium text-gray-700 group-hover:text-primary-900">Edit Profile</span>
                    <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-primary-900 group-hover:translate-x-1 transition-all" />
                  </button>
                  <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors group">
                    <span className="text-sm font-medium text-gray-700 group-hover:text-primary-900">Manage Devices</span>
                    <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-primary-900 group-hover:translate-x-1 transition-all" />
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>
      </main>
    </div>
  );
};

// Component helper for the arrow right icon used in Quick Actions
const ArrowRight = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14"></path>
    <path d="m12 5 7 7-7 7"></path>
  </svg>
);

export default Home;
