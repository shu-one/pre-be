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

  milestoneNew: {
    path: '/goals/:goalId/milestones/new',

    build: (goalId: number) => `/goals/${goalId}/milestones/new`,
  },

  milestoneEdit: {
    path: '/goals/:goalId/milestones/:milestoneId/edit',

    build: (goalId: number, milestoneId: number) =>
      `/goals/${goalId}/milestones/${milestoneId}/edit`,
  },
};
