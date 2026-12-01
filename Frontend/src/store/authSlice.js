import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../services/api';

const savedUser = JSON.parse(localStorage.getItem('fincoach_user') || 'null');
const savedToken = localStorage.getItem('fincoach_token') || null;

export const registerUser = createAsyncThunk('auth/register', async (userData, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/auth/register', userData);
    localStorage.setItem('fincoach_token', data.token);
    localStorage.setItem('fincoach_user', JSON.stringify(data.user));
    return data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Registration failed');
  }
});

export const loginUser = createAsyncThunk('auth/login', async (credentials, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/auth/login', credentials);
    localStorage.setItem('fincoach_token', data.token);
    localStorage.setItem('fincoach_user', JSON.stringify(data.user));
    return data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Login failed');
  }
});

export const fetchCurrentUser = createAsyncThunk('auth/fetchMe', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/auth/me');
    localStorage.setItem('fincoach_user', JSON.stringify(data.user));
    return data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to fetch user');
  }
});

export const completeOnboarding = createAsyncThunk('auth/onboarding', async (onboardingData, { rejectWithValue }) => {
  try {
    const { data } = await api.put('/users/onboarding', onboardingData);
    localStorage.setItem('fincoach_user', JSON.stringify(data.user));
    return data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Onboarding failed');
  }
});

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: savedUser,
    token: savedToken,
    isAuthenticated: !!savedToken,
    loading: false,
    error: null,
  },
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.error = null;
      localStorage.removeItem('fincoach_token');
      localStorage.removeItem('fincoach_user');
    },
    clearError(state) {
      state.error = null;
    },
    updateUser(state, action) {
      state.user = { ...state.user, ...action.payload };
      localStorage.setItem('fincoach_user', JSON.stringify(state.user));
    },
    setDemoAuth(state, action) {
      const demoUser = action.payload || {
        _id: 'demo-user-123',
        name: 'Priya Sharma',
        email: 'priya@example.com',
        role: 'student',
        monthlyIncome: 50000,
        currency: 'INR',
        onboardingCompleted: true,
      };
      state.user = demoUser;
      state.token = 'demo-jwt-token';
      state.isAuthenticated = true;
      state.loading = false;
      state.error = null;
      localStorage.setItem('fincoach_token', 'demo-jwt-token');
      localStorage.setItem('fincoach_user', JSON.stringify(demoUser));
    },
  },
  extraReducers: (builder) => {
    builder
      // Register
      .addCase(registerUser.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Login
      .addCase(loginUser.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch current user
      .addCase(fetchCurrentUser.fulfilled, (state, action) => {
        state.user = action.payload.user;
      })
      // Onboarding
      .addCase(completeOnboarding.fulfilled, (state, action) => {
        state.user = action.payload.user;
      });
  },
});

export const { logout, clearError, updateUser, setDemoAuth } = authSlice.actions;
export default authSlice.reducer;
