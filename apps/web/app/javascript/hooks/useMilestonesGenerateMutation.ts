import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PreBeApiClient } from '@/lib/api/PreBeApiClient';
import { Milestone } from './useMilestonesQuery';

export const useMilestonesGenerateMutation = (goal_no: number) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const client = new PreBeApiClient();
      const response = await client.postApi(
        `/api/goals/${goal_no}/milestones/generate`,
        {},
      );
      if (!response.ok) {
        throw new Error('Failed to generate milestones');
      }
      return (await response.json()) as Milestone[];
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['goals', goal_no, 'milestones'],
      });
    },
  });
};
