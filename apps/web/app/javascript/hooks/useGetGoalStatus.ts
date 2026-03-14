import { PreBeApiClient } from '@/lib/api/PreBeApiClient';
import { useQuery } from '@tanstack/react-query';

export type GoalStatus = {
  code: string;
  display_name: string;
};

export const useGetGoalStatus = () => {
  return useQuery({
    queryKey: ['goalStatus'],
    queryFn: async () => {
      const client = new PreBeApiClient();
      const response = await client.getApi('/api/goals/status');
      if (!response.ok) {
        throw new Error('Failed to fetch goal statuses');
      }
      return (await response.json()) as GoalStatus[];
    },
    staleTime: Infinity, // ステータスコードは基本変わらないのでキャッシュを永続化
  });
};
