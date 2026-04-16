import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// User Store
export const useUserStore = create(
  persist(
    (set) => ({
      user: null,
      profile: null,
      isAuthenticated: false,
      isLoading: true,
      
      setUser: (user) => set({ user, isAuthenticated: !!user, isLoading: false }),
      setProfile: (profile) => set({ profile }),
      updateUser: (updates) => set((state) => ({
        user: { ...state.user, ...updates },
        profile: { ...state.profile, ...updates }
      })),
      logout: () => set({ user: null, profile: null, isAuthenticated: false })
    }),
    { name: 'nexus-user-storage' }
  )
);

// Dashboard Store
export const useDashboardStore = create((set) => ({
  widgets: [],
  metrics: {},
  recommendations: [],
  alerts: [],
  
  setWidgets: (widgets) => set({ widgets }),
  addWidget: (widget) => set((state) => ({ widgets: [...state.widgets, widget] })),
  removeWidget: (widgetId) => set((state) => ({
    widgets: state.widgets.filter(w => w.id !== widgetId)
  })),
  updateMetrics: (metrics) => set({ metrics }),
  setRecommendations: (recommendations) => set({ recommendations }),
  addAlert: (alert) => set((state) => ({ alerts: [...state.alerts, alert] })),
  dismissAlert: (alertId) => set((state) => ({
    alerts: state.alerts.filter(a => a.id !== alertId)
  }))
}));

// AI Assistant Store
export const useAIStore = create((set) => ({
  conversations: [],
  currentConversation: null,
  isProcessing: false,
  suggestions: [],
  
  startConversation: (conversation) => set({ currentConversation: conversation }),
  endConversation: () => set({ currentConversation: null }),
  addMessage: (message) => set((state) => ({
    conversations: [...state.conversations, message]
  })),
  setProcessing: (isProcessing) => set({ isProcessing }),
  setSuggestions: (suggestions) => set({ suggestions }),
  clearConversations: () => set({ conversations: [], currentConversation: null })
}));

// Productivity Store
export const useProductivityStore = create(
  persist(
    (set) => ({
      tasks: [],
      habits: [],
      goals: [],
      routines: [],
      
      addTask: (task) => set((state) => ({ tasks: [...state.tasks, { ...task, id: Date.now() }] })),
      updateTask: (id, updates) => set((state) => ({
        tasks: state.tasks.map(t => t.id === id ? { ...t, ...updates } : t)
      })),
      deleteTask: (id) => set((state) => ({
        tasks: state.tasks.filter(t => t.id !== id)
      })),
      addHabit: (habit) => set((state) => ({ habits: [...state.habits, { ...habit, id: Date.now() }] })),
      trackHabit: (id, date) => set((state) => ({
        habits: state.habits.map(h => h.id === id ? { ...h, trackedDates: [...(h.trackedDates || []), date] } : h)
      })),
      addGoal: (goal) => set((state) => ({ goals: [...state.goals, { ...goal, id: Date.now() }] })),
      updateGoalProgress: (id, progress) => set((state) => ({
        goals: state.goals.map(g => g.id === id ? { ...g, progress } : g)
      }))
    }),
    { name: 'nexus-productivity-storage' }
  )
);

// Community Store
export const useCommunityStore = create((set) => ({
  posts: [],
  communities: [],
  connections: [],
  notifications: [],
  
  setPosts: (posts) => set({ posts }),
  addPost: (post) => set((state) => ({ posts: [post, ...state.posts] })),
  likePost: (postId) => set((state) => ({
    posts: state.posts.map(p => p.id === postId ? { ...p, likes: p.likes + 1 } : p)
  })),
  setCommunities: (communities) => set({ communities }),
  joinCommunity: (communityId) => set((state) => ({
    communities: state.communities.map(c => 
      c.id === communityId ? { ...c, isMember: true, memberCount: c.memberCount + 1 } : c
    )
  })),
  addNotification: (notification) => set((state) => ({
    notifications: [notification, ...state.notifications]
  })),
  markNotificationRead: (id) => set((state) => ({
    notifications: state.notifications.map(n => n.id === id ? { ...n, read: true } : n)
  }))
}));

// Settings Store
export const useSettingsStore = create(
  persist(
    (set) => ({
      theme: 'dark',
      language: 'es',
      notifications: {
        email: true,
        push: true,
        sound: true
      },
      privacy: {
        profileVisibility: 'public',
        showActivity: true,
        allowMessages: 'everyone'
      },
      
      setTheme: (theme) => set({ theme }),
      setLanguage: (language) => set({ language }),
      updateNotifications: (settings) => set((state) => ({
        notifications: { ...state.notifications, ...settings }
      })),
      updatePrivacy: (settings) => set((state) => ({
        privacy: { ...state.privacy, ...settings }
      }))
    }),
    { name: 'nexus-settings-storage' }
  )
);
