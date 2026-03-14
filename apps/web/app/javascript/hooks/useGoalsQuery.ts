import { useQuery } from '@tanstack/react-query';
import { PreBeApiClient } from '@/lib/api/PreBeApiClient';

export type Goal = {
  id: string;
  title: string;
  description: string;
  status: string;
  goal_no: number;
};

export const useGoalsQuery = (param: { status?: string }) => {
  return useQuery({
    queryKey: ['goals', param.status],
    queryFn: async () => {
      const client = new PreBeApiClient();

      const searchParams = new URLSearchParams();
      if (param.status) {
        searchParams.append('status', param.status);
      }

      const url = searchParams.toString()
        ? `/api/goals?${searchParams.toString()}`
        : '/api/goals';

      const response = await client.getApi(url.toString());
      if (!response.ok) {
        throw new Error('Failed to fetch goal statuses');
      }
      return (await response.json()) as Goal[];
    },
  });
};
