import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PreBeApiClient } from '@/lib/api/PreBeApiClient';
import { milestoneEditSchema } from '@/shema/milestones';
import { z } from 'zod';
import { Milestone } from './useMilestonesQuery';

export const useMilestoneMutate = (param: { goal_no: number, milestone_no: number }) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: z.infer<typeof milestoneEditSchema>) => {
      const client = new PreBeApiClient();
      const response = await client.putApi(`/api/goals/${param.goal_no}/milestones/${param.milestone_no}`, {
        title: data.title,
        description: data.description,
        status: data.status,
      });
      if (!response.ok) {
        throw new Error('Failed to update milestone');
      }
      return (await response.json()) as Milestone;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ['goals', param.goal_no, 'milestones'],
      });
      await queryClient.invalidateQueries({
        queryKey: ['goals', param.goal_no, 'milestones', param.milestone_no],
      });
    },
  });
};
