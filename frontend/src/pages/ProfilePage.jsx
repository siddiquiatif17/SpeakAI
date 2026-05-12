import { useState, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import Navbar from '../components/common/Navbar';
import { updateProfile, updateUserStats } from '../store/authSlice';
import { authAPI } from '../api/authApi';
import { HiOutlineUser, HiOutlineEnvelope, HiOutlineLockClosed, HiOutlineCheck, HiOutlineCamera } from 'react-icons/hi2';
import toast from 'react-hot-toast';

const ProfilePage = () => {
  const { user } = useSelector((s) => s.auth);
  const dispatch = useDispatch();
  const [profileData, setProfileData] = useState({ name: user?.name || '', bio: user?.bio || '' });
  const [passwordData, setPasswordData] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [goals, setGoals] = useState(user?.goals || []);
  const [saving, setSaving] = useState(false);
  const [changingPw, setChangingPw] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  const allGoals = [
    { id: 'job_interview', label: 'Job Interviews', emoji: '💼' },
    { id: 'public_speaking', label: 'Public Speaking', emoji: '🎤' },
    { id: 'negotiation', label: 'Negotiation', emoji: '💰' },
    { id: 'casual', label: 'Casual Talk', emoji: '☕' },
    { id: 'debate', label: 'Debate', emoji: '⚔️' },
    { id: 'presentation', label: 'Presentations', emoji: '📊' },
  ];

  const toggleGoal = (id) => {
    setGoals((prev) => prev.includes(id) ? prev.filter((g) => g !== id) : [...prev, id]);
  };

  const handleSaveProfile = async () => {
    setSaving(true);
    try {
      await dispatch(updateProfile({ ...profileData, goals })).unwrap();
      toast.success('Profile updated!');
    } catch (err) {
      toast.error(err || 'Update failed');
    }
    setSaving(false);
  };

  const handleAvatarChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      return toast.error('File size must be less than 2MB');
    }

    const formData = new FormData();
    formData.append('avatar', file);

    setUploading(true);
    try {
      const res = await authAPI.uploadAvatar(formData);
      dispatch(updateUserStats({ avatar: res.data.avatar }));
      toast.success('Avatar updated!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      return toast.error('Passwords do not match');
    }
    if (passwordData.newPassword.length < 6) {
      return toast.error('Password must be at least 6 characters');
    }
    setChangingPw(true);
    try {
      await authAPI.changePassword({ currentPassword: passwordData.currentPassword, newPassword: passwordData.newPassword });
      toast.success('Password changed!');
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to change password');
    }
    setChangingPw(false);
  };

  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold text-white mb-8">Profile <span className="gradient-text">Settings</span></h1>

          {/* Avatar & Info */}
          <div className="glass-card mb-6">
            <div className="flex items-center gap-6 mb-8">
              <div className="relative group">
                <div className="w-24 h-24 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl flex items-center justify-center text-3xl font-bold overflow-hidden shadow-xl border-2 border-indigo-500/20">
                  {user?.avatar ? (
                    <img src={user.avatar.startsWith('http') ? user.avatar : `${API_URL}/${user.avatar}`} alt="Avatar" className="w-full h-full object-cover" />
                  ) : (
                    user?.name?.charAt(0)?.toUpperCase() || 'U'
                  )}
                  {uploading && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                      <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    </div>
                  )}
                </div>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute -bottom-2 -right-2 w-10 h-10 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-110 active:scale-95"
                >
                  <HiOutlineCamera className="w-5 h-5" />
                </button>
                <input type="file" ref={fileInputRef} onChange={handleAvatarChange} className="hidden" accept="image/*" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">{user?.name}</h2>
                <p className="text-gray-400">{user?.email}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${user?.isVerified ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                    {user?.isVerified ? 'Verified Account' : 'Unverified Account'}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                <div className="relative">
                  <HiOutlineUser className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input type="text" value={profileData.name} onChange={(e) => setProfileData({ ...profileData, name: e.target.value })} className="input-field pl-12" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Bio <span className="text-gray-500">(max 150 chars)</span></label>
                <textarea value={profileData.bio} onChange={(e) => setProfileData({ ...profileData, bio: e.target.value.slice(0, 150) })} className="input-field resize-none h-20" placeholder="Tell us about yourself..." />
                <p className="text-xs text-gray-500 mt-1">{profileData.bio.length}/150</p>
              </div>
            </div>
          </div>

          {/* Goals */}
          <div className="glass-card mb-6">
            <h3 className="text-lg font-semibold text-white mb-4">Communication Goals</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {allGoals.map((g) => (
                <button
                  key={g.id}
                  onClick={() => toggleGoal(g.id)}
                  className={`flex items-center gap-2 px-4 py-3 rounded-xl border transition-all duration-300 text-sm ${
                    goals.includes(g.id)
                      ? 'bg-indigo-600/20 border-indigo-500/50 text-indigo-300'
                      : 'bg-gray-800/50 border-gray-700 text-gray-400 hover:border-gray-600'
                  }`}
                >
                  <span>{g.emoji}</span>
                  <span>{g.label}</span>
                  {goals.includes(g.id) && <HiOutlineCheck className="w-4 h-4 ml-auto text-indigo-400" />}
                </button>
              ))}
            </div>
          </div>

          <button onClick={handleSaveProfile} disabled={saving} className="btn-primary w-full mb-8">
            {saving ? 'Saving...' : 'Save Profile'}
          </button>

          {/* Change Password */}
          <div className="glass-card">
            <h3 className="text-lg font-semibold text-white mb-4">Change Password</h3>
            <form onSubmit={handleChangePassword} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Current Password</label>
                <div className="relative">
                  <HiOutlineLockClosed className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input type="password" value={passwordData.currentPassword} onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })} className="input-field pl-12" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">New Password</label>
                <div className="relative">
                  <HiOutlineLockClosed className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input type="password" value={passwordData.newPassword} onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })} className="input-field pl-12" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Confirm New Password</label>
                <div className="relative">
                  <HiOutlineLockClosed className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input type="password" value={passwordData.confirmPassword} onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })} className="input-field pl-12" />
                </div>
              </div>
              <button type="submit" disabled={changingPw} className="btn-secondary w-full">
                {changingPw ? 'Changing...' : 'Change Password'}
              </button>
            </form>
          </div>

          {/* Account Stats */}
          <div className="glass-card mt-6">
            <h3 className="text-lg font-semibold text-white mb-4">Account Stats</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-900/50 rounded-xl p-4 text-center">
                <p className="text-2xl font-bold text-indigo-400">{user?.totalSessions || 0}</p>
                <p className="text-xs text-gray-400 mt-1">Sessions</p>
              </div>
              <div className="bg-gray-900/50 rounded-xl p-4 text-center">
                <p className="text-2xl font-bold text-green-400">{user?.totalMinutes || 0}</p>
                <p className="text-xs text-gray-400 mt-1">Minutes</p>
              </div>
              <div className="bg-gray-900/50 rounded-xl p-4 text-center">
                <p className="text-2xl font-bold text-amber-400">{user?.currentStreak || 0}🔥</p>
                <p className="text-xs text-gray-400 mt-1">Current Streak</p>
              </div>
              <div className="bg-gray-900/50 rounded-xl p-4 text-center">
                <p className="text-2xl font-bold text-purple-400">{user?.longestStreak || 0}</p>
                <p className="text-xs text-gray-400 mt-1">Best Streak</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProfilePage;
