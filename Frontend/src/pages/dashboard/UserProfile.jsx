import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  User,
  Mail,
  Phone,
  BookOpen,
  GraduationCap,
  Calendar,
  DollarSign,
  Save,
  CheckCircle,
  AlertCircle,
  Shield,
  Key,
  LogOut,
  ShieldCheck,
  Lock,
} from 'lucide-react';
import { Card, Button, Input, Badge, Avatar } from '../../components/ui';
import api from '../../services/api';
import { updateUser, logout } from '../../store/authSlice';

export default function UserProfile() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    college: '',
    course: '',
    year: '',
    role: 'student',
    monthlyIncome: '',
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        college: user.college || '',
        course: user.course || '',
        year: user.year || '',
        role: user.role || 'student',
        monthlyIncome: user.monthlyIncome !== undefined ? user.monthlyIncome : '',
      });
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess('');
    setError('');

    try {
      const payload = {
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        college: formData.college.trim(),
        course: formData.course.trim(),
        year: formData.year.trim(),
        role: formData.role,
        monthlyIncome: Number(formData.monthlyIncome) || 0,
      };

      const res = await api.put('/users/profile', payload);
      if (res.data?.user) {
        dispatch(updateUser(res.data.user));
        setSuccess('Profile updated successfully!');
        setTimeout(() => setSuccess(''), 4000);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-[#111827] dark:text-white tracking-tight">
          User Profile & Security
        </h2>
        <p className="text-xs text-[#64748B] dark:text-[#9CA3AF] mt-0.5">
          Manage your identity, academic details, financial defaults, and account protection.
        </p>
      </div>

      {/* Feedback Messages */}
      {success && (
        <div className="p-3.5 rounded-xl bg-[#DCFCE7] dark:bg-[#16A34A]/20 border border-[#BBF7D0] dark:border-[#16A34A]/30 text-xs text-[#16A34A] flex items-center gap-2">
          <CheckCircle className="w-4 h-4 shrink-0" />
          <span>{success}</span>
        </div>
      )}
      {error && (
        <div className="p-3.5 rounded-xl bg-[#FEE2E2] dark:bg-[#DC2626]/20 border border-[#FECACA] dark:border-[#DC2626]/30 text-xs text-[#DC2626] flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Avatar & Summary Card */}
        <div className="lg:col-span-4 space-y-4">
          <Card className="p-6 text-center space-y-4">
            <div className="w-20 h-20 rounded-2xl bg-[#625BEE] text-white flex items-center justify-center text-2xl font-bold mx-auto shadow-xs">
              {user?.name?.slice(0, 2).toUpperCase() || 'FC'}
            </div>
            <div>
              <h3 className="text-base font-bold text-[#111827] dark:text-white">
                {user?.name || 'FinCoach User'}
              </h3>
              <p className="text-xs text-[#64748B] dark:text-[#9CA3AF] mt-0.5">{user?.email}</p>
            </div>
            <Badge variant="primary" className="capitalize">
              {formData.role} Member
            </Badge>

            <div className="pt-4 border-t border-[#E5E7EB] dark:border-[#1F2937] text-left text-xs space-y-2.5 text-[#64748B] dark:text-[#9CA3AF]">
              <div className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-[#625BEE]" />
                <span className="truncate">{formData.college || 'Institution not set'}</span>
              </div>
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#625BEE]" />
                <span className="truncate">{formData.course ? `${formData.course} (${formData.year || 'N/A'})` : 'Course not set'}</span>
              </div>
              <div className="flex items-center gap-2 text-[#16A34A]">
                <ShieldCheck className="w-4 h-4" />
                <span>Verified FinCoach Account</span>
              </div>
            </div>

            <div className="pt-2">
              <Button
                variant="outline"
                size="sm"
                fullWidth
                onClick={handleLogout}
                className="text-[#DC2626] border-[#DC2626]/30 hover:bg-[#FEE2E2]"
                icon={<LogOut className="w-3.5 h-3.5" />}
              >
                Sign Out
              </Button>
            </div>
          </Card>

          {/* Security & Password Card */}
          <Card className="p-6 space-y-3">
            <span className="text-xs font-bold text-[#111827] dark:text-white flex items-center gap-1.5 pb-2 border-b border-[#E5E7EB] dark:border-[#1F2937]">
              <Lock className="w-4 h-4 text-[#625BEE]" />
              Security Settings
            </span>
            <div className="text-xs space-y-2 text-[#64748B] dark:text-[#9CA3AF]">
              <div className="flex items-center justify-between">
                <span>Password</span>
                <span className="text-[#625BEE] font-semibold cursor-pointer hover:underline">Change</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Two-Factor Auth</span>
                <Badge variant="neutral" size="sm">Optional</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span>Active Sessions</span>
                <span className="text-[#16A34A] font-semibold">1 Active</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Right Column: Profile Edit Form */}
        <Card className="lg:col-span-8 p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <h3 className="text-sm font-bold text-[#111827] dark:text-white pb-2 border-b border-[#E5E7EB] dark:border-[#1F2937]">
              Personal Information
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Priya Sharma"
                required
              />
              <Input
                label="Email Address (Read-only)"
                name="email"
                value={formData.email}
                disabled
                className="opacity-70"
              />
              <Input
                label="Phone Number"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 9876543210"
              />
              <div>
                <label className="block text-xs font-semibold text-[#111827] dark:text-white mb-1.5">
                  Account Role
                </label>
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-xl border border-[#E5E7EB] dark:border-[#1F2937] bg-white dark:bg-[#111827] text-[#111827] dark:text-white text-xs focus:outline-none focus:ring-2 focus:ring-[#625BEE]"
                >
                  <option value="student">Student</option>
                  <option value="professional">Young Professional</option>
                  <option value="parent">Parent</option>
                </select>
              </div>
            </div>

            <h3 className="text-sm font-bold text-[#111827] dark:text-white pt-4 pb-2 border-b border-[#E5E7EB] dark:border-[#1F2937]">
              Academic & Financial Background
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="College / University"
                name="college"
                value={formData.college}
                onChange={handleChange}
                placeholder="e.g. IIT Bombay / Delhi University"
              />
              <Input
                label="Course / Major"
                name="course"
                value={formData.course}
                onChange={handleChange}
                placeholder="e.g. B.Tech Computer Science"
              />
              <Input
                label="Academic Year"
                name="year"
                value={formData.year}
                onChange={handleChange}
                placeholder="e.g. 2nd Year"
              />
              <Input
                label="Base Monthly Pocket Money / Stipend (₹)"
                type="number"
                name="monthlyIncome"
                value={formData.monthlyIncome}
                onChange={handleChange}
                placeholder="15000"
              />
            </div>

            <div className="pt-4 flex justify-end">
              <Button type="submit" variant="primary" loading={loading} icon={<Save className="w-4 h-4" />}>
                Save Changes
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
