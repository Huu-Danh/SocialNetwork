const __ENDPOINT__ = {
  AUTH: {
    LOGIN: '/login',
    LOGOUT: '/logout',
  },

  CUSTOMER: {
    LIST: '/customers',
    DETAIL: '/customer',
  },

  PACKAGE: {
    LIST: '/packages',
    DETAIL: '/package',
  },
} as const

export default Object.freeze(__ENDPOINT__)
