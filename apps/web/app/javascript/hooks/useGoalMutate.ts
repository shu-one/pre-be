import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PreBeApiClient } from '@/lib/api/PreBeApiClient';
import { goalEditSchema } from '@/shema/goals';
import { z } from 'zod';

export type Goal = {
  id: string;
  title: string;
  description: string;
  status: string;
  goal_no: number;
};

export const useGoalMutate = (param: { goalNo: number }) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: z.infer<typeof goalEditSchema>) => {
      const client = new PreBeApiClient();
      const response = await client.putApi(`/api/goals/${param.goalNo}`, {
        title: data.title,
        description: data.description,
        status: data.status,
      });
      if (!response.ok) {
        throw new Error('Failed to fetch goal statuses');
      }
      return (await response.json()) as Goal;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ['goals', param.goalNo],
      });
    },
  });
};
