import { useEffect } from 'react';
import { supabase } from '../supabase';

function Login() {
  const signInWithGoogle = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin + '/lead',
      },
    });

    if (error) {
      console.error('Google login error:', error.message);
      alert('Login failed: ' + error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-600 to-indigo-700 flex items-center justify-center p-6">
      <div className="bg-white rounded-3xl shadow-xl p-10 w-full max-w-md text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Welcome to LeadPulse</h1>
        <p className="text-gray-600 mb-8">
          Sign in to request your free call. It's quick and secure.
        </p>

        <button
          onClick={signInWithGoogle}
          className="w-full bg-white border border-gray-300 hover:bg-gray-50 text-gray-900 font-medium py-4 rounded-xl transition-all flex items-center justify-center gap-3 shadow-sm"
        >
          <img 
            src="https://www.google.com/favicon.ico" 
            alt="Google" 
            className="w-6 h-6"
          />
          Continue with Google
        </button>

        <p className="text-xs text-gray-500 mt-6">
          We only use your email and name to personalize your experience.
        </p>
      </div>
    </div>
  );
}

export default Login;