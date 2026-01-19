import React, { useState } from 'react';
import { Key, ArrowRight, Lock } from 'lucide-react';
import { motion } from 'framer-motion';

const LoginScreen = ({ onLogin }) => {
  const [key, setKey] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Call main process to validate key
      const isValid = await window.electron.ipcRenderer.invoke('validate-key', key);
      
      if (isValid) {
        onLogin();
      } else {
        setError('Geçersiz Anahtar (Invalid Key)');
      }
    } catch (err) {
      setError('Bir hata oluştu.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative h-full w-full flex items-center justify-center bg-black">
      {/* Background Image Layer */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0 opacity-60"
        style={{ 
          backgroundImage: `url('/background.jpg')`, // User needs to place image here
          backgroundPosition: 'center',
          filter: 'blur(3px)'
        }}
      />
      
      {/* Fire overlay effect (CSS gradient fallback) */}
      <div className="absolute inset-0 bg-gradient-to-t from-red-900/40 via-transparent to-black/80 z-0 pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-md p-8 rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10 shadow-2xl"
      >
        <div className="text-center mb-8">
            {/* Logo Placeholder */}
            <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-tr from-orange-600 to-red-900 flex items-center justify-center shadow-[0_0_30px_rgba(255,69,0,0.6)]">
                <Lock className="text-white w-10 h-10" />
            </div>
            <h1 className="text-4xl font-bold text-white tracking-wider mb-2" style={{ textShadow: '0 0 10px rgba(255, 0, 0, 0.7)' }}>FEDAI</h1>
            <p className="text-gray-400 text-sm uppercase tracking-widest">System Access</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-600 to-red-600 rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative flex items-center bg-gray-900 rounded-lg border border-gray-700 focus-within:border-orange-500 transition-colors">
              <div className="pl-4 text-gray-500">
                <Key size={20} />
              </div>
              <input
                type="text"
                value={key}
                onChange={(e) => setKey(e.target.value)}
                placeholder="Enter License Key"
                className="w-full bg-transparent text-white p-4 focus:outline-none placeholder-gray-600 font-mono"
                autoFocus
              />
            </div>
          </div>

          {error && (
            <motion.p 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-500 text-center text-sm font-medium"
            >
                {error}
            </motion.p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-gradient-to-r from-red-700 to-orange-700 hover:from-red-600 hover:to-orange-600 text-white font-bold rounded-lg shadow-lg transform transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
                <span className="animate-pulse">Verifying...</span>
            ) : (
                <>
                    <span>ENTER SYSTEM</span>
                    <ArrowRight size={18} />
                </>
            )}
          </button>
        </form>

        <div className="mt-8 text-center">
            <p className="text-xs text-gray-600">Protected by Fedai Security Systems © 2026</p>
        </div>
      </motion.div>
    </div>
  );
};

export default LoginScreen;
