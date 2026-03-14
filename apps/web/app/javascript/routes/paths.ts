export const PATH = {
  top: {
    path: '/',
  },

  sessionNew: {
    path: '/session/new',
  },

  accountsNew: {
    path: '/accounts/new',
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

  goalEdit: {
    path: '/goals/:goalId/edit',

    build: (goalId: number) => `/goals/${goalId}/edit`,
  },
};
