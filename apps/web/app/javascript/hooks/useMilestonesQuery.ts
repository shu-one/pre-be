import { useQuery } from '@tanstack/react-query';
import { PreBeApiClient } from '@/lib/api/PreBeApiClient';

export type Milestone = {
  id: string;
  goals_id: string;
  milestone_no: number;
  title: string;
  description: string;
  status: string;
};

export const useMilestonesQuery = (param: { goal_no: number }) => {
  return useQuery({
    queryKey: ['goals', param.goal_no, 'milestones'],
    queryFn: async () => {
      const client = new PreBeApiClient();
      const response = await client.getApi(`/api/goals/${param.goal_no}/milestones`);
      if (!response.ok) {
        throw new Error('Failed to fetch milestones');
      }
      return (await response.json()) as Milestone[];
    },
  });
};
