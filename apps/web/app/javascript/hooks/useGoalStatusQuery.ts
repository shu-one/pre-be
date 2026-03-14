import { PreBeApiClient } from '@/lib/api/PreBeApiClient';
import { useQuery } from '@tanstack/react-query';

export type GoalStatus = {
  code: string;
  display_name: string;
};

export const useGoalStatusQuery = () => {
  return useQuery({
    queryKey: ['goalStatus'],
    queryFn: async () => {
      const client = new PreBeApiClient();
      const response = await client.getApi('/api/goals/status');
      if (!response.ok) {
        throw new Error('Failed to fetch goal statuses');
      }
      return new Map(
        ((await response.json()) as GoalStatus[]).map((status) => [
          status.code,
          status.display_name,
        ]),
      );
    },
    staleTime: Infinity, // ステータスコードは基本変わらないのでキャッシュを永続化
  });
};
