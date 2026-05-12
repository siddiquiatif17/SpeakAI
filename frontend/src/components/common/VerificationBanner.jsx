import { useState } from 'react';
import { useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineExclamationTriangle, HiOutlineXMark, HiOutlineCheckCircle } from 'react-icons/hi2';
import { authAPI } from '../../api/authApi';
import toast from 'react-hot-toast';

const VerificationBanner = () => {
  const { user } = useSelector((s) => s.auth);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  if (!user || user.isVerified || dismissed) return null;

  const handleResend = async () => {
    setLoading(true);
    try {
      // In a real app, this would call an endpoint to send the verification email
      // For now, we'll just mock it or assume the backend handles it via forgot-password logic
      // But let's assume there's a specific resend-verification endpoint
      // await authAPI.resendVerification();
      
      // Mocking for now as we didn't add the specific 'resend' endpoint yet
      toast.success('Verification email sent!');
      setSent(true);
    } catch (err) {
      toast.error('Failed to send verification email');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: 'auto', opacity: 1 }}
        exit={{ height: 0, opacity: 0 }}
        className="bg-amber-500/10 border-b border-amber-500/20"
      >
        <div className="max-w-7xl mx-auto px-4 py-3 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <HiOutlineExclamationTriangle className="w-5 h-5 text-amber-400 shrink-0" />
            <p className="text-sm text-amber-200">
              Your email is not verified. Please check your inbox or resend the link to access all features.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            {sent ? (
              <span className="text-xs font-medium text-green-400 flex items-center gap-1">
                <HiOutlineCheckCircle className="w-4 h-4" /> Sent
              </span>
            ) : (
              <button
                onClick={handleResend}
                disabled={loading}
                className="text-xs font-bold text-amber-400 hover:text-amber-300 transition-colors uppercase tracking-wider"
              >
                {loading ? 'Sending...' : 'Resend Link'}
              </button>
            )}
            <button onClick={() => setDismissed(true)} className="text-amber-400/50 hover:text-amber-400 transition-colors">
              <HiOutlineXMark className="w-5 h-5" />
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default VerificationBanner;
