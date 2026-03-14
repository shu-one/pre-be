import { PreBeApiClient } from '@/lib/api/PreBeApiClient';
import { useQuery } from '@tanstack/react-query';

export type MilestoneStatus = {
  code: string;
  display_name: string;
};

export const useMilestoneStatusQuery = () => {
  return useQuery({
    queryKey: ['milestoneStatus'],
    queryFn: async () => {
      const client = new PreBeApiClient();
      const response = await client.getApi(
        `/api/milestones/status`,
      );
      if (!response.ok) {
        throw new Error('Failed to fetch goal statuses');
      }
      return (await response.json()) as MilestoneStatus[];
    },
    staleTime: Infinity, // ステータスコードは基本変わらないのでキャッシュを永続化
  });
};
