const __ROUTE__ = {
  UNDEFINED_ROUTE: '/not-found',

  HOME: '/',

  USER: {
    INDEX: '/user',
    NEW: '/user/new',
    DETAIL: '/user/:id',
  },

  SETTINGS: '/settings',

  AUTH: {
    INDEX: '/auth',
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
  },
} as const

export default Object.freeze(__ROUTE__)
