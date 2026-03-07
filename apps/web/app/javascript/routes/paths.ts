export const PATH = {
  top: {
    path: '/',
  },

  goals: {
    path: '/goals',
  },

  goalDetail: {
    path: '/goals/:goalId',

    build: (goalId: string) => `/goals/${goalId}`,
  },
};
