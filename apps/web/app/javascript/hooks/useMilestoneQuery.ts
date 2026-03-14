import { useQuery } from '@tanstack/react-query';
import { PreBeApiClient } from '@/lib/api/PreBeApiClient';
import { Milestone } from './useMilestonesQuery';

export const useMilestoneQuery = (param: { goal_no: number, milestone_no: number }) => {
  return useQuery({
    queryKey: ['goals', param.goal_no, 'milestones', param.milestone_no],
    queryFn: async () => {
      const client = new PreBeApiClient();
      const response = await client.getApi(`/api/goals/${param.goal_no}/milestones/${param.milestone_no}`);
      if (!response.ok) {
        throw new Error('Failed to fetch milestone');
      }
      return (await response.json()) as Milestone;
    },
  });
};
