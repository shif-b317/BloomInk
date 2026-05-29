import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { FiUser, FiImage, FiSave, FiArrowLeft, FiSliders } from 'react-icons/fi';

const Profile = () => {
  const { user, token, updateProfile } = useAuth();
  const navigate = useNavigate();

  const [bio, setBio] = useState('');
  const [avatar, setAvatar] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }

    if (user) {
      setBio(user.bio || '');
      setAvatar(user.avatar || '');
    }
  }, [user, token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const result = await updateProfile(bio, avatar);
    setSaving(false);
    
    if (result.success) {
      alert('Profile updated successfully!');
      navigate('/dashboard');
    } else {
      alert(result.message);
    }
  };

  return (
    <div className="min-h-screen bg-oatmilk flex flex-col font-poppins text-forest">
      {/* Navbar */}
      <Navbar />

      <main className="flex-grow max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        {/* Back Link */}
        <Link to="/dashboard" className="inline-flex items-center gap-1.5 text-forest/60 hover:text-clay text-sm font-semibold mb-8 transition-colors">
          <FiArrowLeft size={16} /> Back to dashboard
        </Link>

        {/* Setting Panel */}
        <div className="bg-white border border-peony/25 rounded-[32px] p-6 sm:p-10 shadow-sm space-y-8">
          <div>
            <h1 className="font-serif text-3xl font-bold flex items-center gap-2">
              <FiSliders size={26} className="text-clay" /> Settings
            </h1>
            <p className="text-xs sm:text-sm text-forest/50 mt-1">
              Customize your public creator profile and digital avatar.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Live avatar preview */}
            <div className="flex flex-col sm:flex-row items-center gap-4.5 pb-6 border-b border-peony/10">
              <div className="relative">
                <img
                  src={avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&h=256&fit=crop'}
                  alt="Avatar Preview"
                  className="w-24 h-24 rounded-full object-cover border-4 border-peony shadow-sm"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&h=256&fit=crop';
                  }}
                />
              </div>
              <div className="text-center sm:text-left space-y-1.5">
                <h3 className="font-bold font-serif text-lg">{user?.username || 'Writer'}</h3>
                <p className="text-xs text-forest/50">Your avatar will be shown on all published posts and comments.</p>
              </div>
            </div>

            {/* Avatar URL Input */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-forest/70 pl-1 flex items-center gap-1.5">
                <FiImage size={13} /> Avatar Image URL
              </label>
              <input
                type="text"
                placeholder="https://unsplash.com/..."
                value={avatar}
                onChange={(e) => setAvatar(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl bg-peony/10 border border-peony/20 text-sm focus:outline-none focus:border-clay/50 focus:bg-white transition-all duration-300"
              />
            </div>

            {/* Bio input */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-forest/70 pl-1 flex items-center gap-1.5">
                <FiUser size={13} /> About Me / Bio
              </label>
              <textarea
                rows="4"
                placeholder="Share a short quote, summary, or description of your interests..."
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                maxLength={200}
                className="w-full px-4 py-3 rounded-2xl bg-peony/10 border border-peony/20 text-sm focus:outline-none focus:border-clay/50 focus:bg-white transition-all duration-300 resize-none"
              />
              <div className="flex justify-between items-center text-[10px] text-forest/40 px-1">
                <span>Maximum 200 characters.</span>
                <span>{bio.length}/200</span>
              </div>
            </div>

            {/* Actions */}
            <button
              type="submit"
              disabled={saving}
              className="w-full py-3 rounded-2xl bg-clay text-oatmilk text-sm font-semibold hover:bg-forest transition-colors duration-300 shadow-md flex items-center justify-center gap-2"
            >
              <FiSave size={15} /> {saving ? 'Saving changes...' : 'Save Profile Changes'}
            </button>
          </form>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Profile;
