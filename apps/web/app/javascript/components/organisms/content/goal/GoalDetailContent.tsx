import { useNavigate, useParams } from 'react-router-dom';
import { useGoalQuery } from '@/hooks/useGoalQuery';
import { Card, CardContent, CardHeader } from '@/components/atoms/card';
import { useGoalStatusQuery } from '@/hooks/useGoalStatusQuery';
import { Pencil } from 'lucide-react';
import { Button } from '@/components/atoms/button';
import { PATH } from '@/routes/paths';

export const GoalDetailContent = () => {
  const navigate = useNavigate();

  const { goalId } = useParams<{ goalId: string }>();
  const goalNo = goalId ? Number.parseInt(goalId, 10) : undefined;
  const { data: goal, isLoading: isLoadingGoal } = useGoalQuery({
    goal_no: goalNo ?? 0,
  });

  const { data: goalStatus, isLoading: isLoadingGoalStatus } =
    useGoalStatusQuery();

  if (isLoadingGoal || isLoadingGoalStatus) {
    return <div>Loading...</div>;
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-row justify-between">
        <h2 className="scroll-m-20 pb-2 text-2xl font-semibold tracking-tight">
          目標: {goal!.title}
        </h2>
        <Button
          variant="outline"
          size="icon"
          onClick={() => navigate(PATH.goalEdit.build(goal!.goal_no))}
        >
          <Pencil />
        </Button>
      </div>
      <Card>
        <CardContent className="flex flex-row space-x-2">
          <p className="underline">ステータス</p>
          <p>{goalStatus?.get(goal!.status)}</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>説明</CardHeader>
        <CardContent>
          <div
            className="text-muted-foreground"
            style={{ whiteSpace: 'pre-wrap' }}
          >
            {goal!.description}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
