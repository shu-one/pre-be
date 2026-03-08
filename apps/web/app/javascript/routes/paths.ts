export const PATH = {
  top: {
    path: '/',
  },

  goals: {
    path: '/goals',
  },

  goalsNew: {
    path: '/goals/new',
  },

  goalDetail: {
    path: '/goals/:goalId',

    build: (goalId: number) => `/goals/${goalId}`,
  },
};
