import { createSlice } from '@reduxjs/toolkit';

const savedDarkMode = localStorage.getItem('fincoach_darkMode') === 'true';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    darkMode: savedDarkMode,
    sidebarOpen: true,
    toasts: [],
    loading: {},
  },
  reducers: {
    toggleDarkMode(state) {
      state.darkMode = !state.darkMode;
      localStorage.setItem('fincoach_darkMode', state.darkMode);
      if (state.darkMode) {
        document.body.classList.add('dark');
      } else {
        document.body.classList.remove('dark');
      }
    },
    setDarkMode(state, action) {
      state.darkMode = action.payload;
      localStorage.setItem('fincoach_darkMode', action.payload);
      if (action.payload) {
        document.body.classList.add('dark');
      } else {
        document.body.classList.remove('dark');
      }
    },
    toggleSidebar(state) {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setSidebarOpen(state, action) {
      state.sidebarOpen = action.payload;
    },
    addToast(state, action) {
      const id = Date.now().toString();
      state.toasts.push({ id, ...action.payload });
    },
    removeToast(state, action) {
      state.toasts = state.toasts.filter((t) => t.id !== action.payload);
    },
    setLoading(state, action) {
      const { key, value } = action.payload;
      state.loading[key] = value;
    },
  },
});

export const { toggleDarkMode, setDarkMode, toggleSidebar, setSidebarOpen, addToast, removeToast, setLoading } = uiSlice.actions;
export default uiSlice.reducer;
