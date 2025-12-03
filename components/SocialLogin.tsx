import React from 'react';
import { Github, Facebook } from 'lucide-react';

const SocialLogin: React.FC = () => {
  const handleSocialClick = (provider: string) => {
    alert(`Demo Only: Connect OAuth for ${provider} to activate.`);
  };

  return (
    <div className="space-y-3 mt-6">
      <div className="relative flex items-center justify-center my-6">
        <div className="h-px bg-white/10 w-full absolute"></div>
        <span className="bg-dark-900 px-3 text-xs text-gray-500 relative uppercase tracking-wider">Or continue with</span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button 
          type="button"
          onClick={() => handleSocialClick('Google')}
          className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-all group"
        >
            {/* Google SVG */}
            <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.26z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
            </svg>
            <span className="text-sm font-medium">Google</span>
        </button>

        <button 
          type="button"
          onClick={() => handleSocialClick('GitHub')}
          className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
        >
          <Github size={20} className="text-white" />
          <span className="text-sm font-medium">GitHub</span>
        </button>
      </div>

      <div className="grid grid-cols-3 gap-3">
         <button 
          type="button"
          onClick={() => handleSocialClick('Microsoft')}
          className="flex items-center justify-center py-2.5 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
          title="Microsoft"
        >
           <svg className="w-5 h-5" viewBox="0 0 23 23">
             <path fill="#f3f3f3" d="M0 0h11v11H0zM12 0h11v11H12zM0 12h11v11H0zM12 12h11v11H12z"/>
           </svg>
        </button>
        <button 
          type="button"
          onClick={() => handleSocialClick('Apple')}
          className="flex items-center justify-center py-2.5 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
          title="Apple"
        >
           <svg className="w-5 h-5 fill-current" viewBox="0 0 384 512">
            <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 52.3-11.4 69.5-34.3z"/>
          </svg>
        </button>
        <button 
          type="button"
          onClick={() => handleSocialClick('Facebook')}
          className="flex items-center justify-center py-2.5 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
          title="Facebook"
        >
           <Facebook size={20} className="text-blue-500" />
        </button>
      </div>
    </div>
  );
};

export default SocialLogin;