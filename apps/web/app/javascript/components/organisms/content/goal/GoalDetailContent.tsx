import { useNavigate, useParams } from 'react-router-dom';
import { useGoalQuery } from '@/hooks/useGoalQuery';
import { Card, CardContent, CardHeader } from '@/components/atoms/card';
import { useGoalStatusQuery } from '@/hooks/useGoalStatusQuery';
import { Pencil, ChevronsUpDown } from 'lucide-react';
import { Button } from '@/components/atoms/button';
import { PATH } from '@/routes/paths';
import { useMilestonesQuery } from '@/hooks/useMilestonesQuery';
import { useMilestoneStatusQuery } from '@/hooks/useMilestoneStatusQuery';
import { useMilestonesGenerateMutation } from '@/hooks/useMilestonesGenerateMutation';
import { Sparkles, Loader2 } from 'lucide-react';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/atoms/collapsible';

export const GoalDetailContent = () => {
  const navigate = useNavigate();

  const { goalId } = useParams<{ goalId: string }>();
  const goalNo = goalId ? Number.parseInt(goalId, 10) : undefined;
  const { data: goal, isLoading: isLoadingGoal } = useGoalQuery({
    goal_no: goalNo ?? 0,
  });

  const { data: goalStatus, isLoading: isLoadingGoalStatus } =
    useGoalStatusQuery();

  const { data: milestones, isLoading: isLoadingMilestones } =
    useMilestonesQuery({
      goal_no: goalNo ?? 0,
    });

  const { data: milestoneStatuses, isLoading: isLoadingMilestoneStatuses } =
    useMilestoneStatusQuery();

  const generateMilestones = useMilestonesGenerateMutation(goalNo ?? 0);

  if (
    isLoadingGoal ||
    isLoadingGoalStatus ||
    isLoadingMilestones ||
    isLoadingMilestoneStatuses
  ) {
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
      <div className="space-y-2">
        <div className="flex flex-row space-x-2">
          <h2 className="scroll-m-20 pb-2 text-2xl font-semibold tracking-tight">
            TODO管理
          </h2>
          <Button
            variant="outline"
            onClick={() => navigate(PATH.milestoneNew.build(goal!.goal_no))}
          >
            <p>マイルストーン追加</p>
          </Button>
          <Button
            variant="outline"
            onClick={() => generateMilestones.mutate()}
            disabled={generateMilestones.isPending}
            className="flex items-center gap-2"
          >
            {generateMilestones.isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="h-4 w-4 text-yellow-500" />
            )}
            <p>AIで生成</p>
          </Button>
        </div>

        <div className="space-y-2 pl-4">
          {milestones?.map((milestone) => (
            <Collapsible key={milestone.id}>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 py-2">
                  <div
                    className="flex cursor-pointer flex-row items-center space-x-2 hover:underline"
                    onClick={() =>
                      navigate(
                        PATH.milestoneEdit.build(
                          goal!.goal_no,
                          milestone.milestone_no,
                        ),
                      )
                    }
                  >
                    <span className="font-semibold text-xl">
                      {milestone.title}
                    </span>
                    <div className="text-sm text-muted-foreground">
                      {milestoneStatuses?.find((s) => s.code === milestone.status)
                        ?.display_name || milestone.status}
                    </div>
                  </div>
                  <CollapsibleTrigger asChild>
                    <Button variant="ghost" size="sm" className="w-9 p-0">
                      <ChevronsUpDown className="h-4 w-4" />
                      <span className="sr-only">Toggle</span>
                    </Button>
                  </CollapsibleTrigger>
                </CardHeader>
                <CollapsibleContent>
                  <CardContent>
                    <div
                      className="text-sm text-muted-foreground"
                      style={{ whiteSpace: 'pre-wrap' }}
                    >
                      {milestone.description}
                    </div>
                  </CardContent>
                </CollapsibleContent>
              </Card>
            </Collapsible>
          ))}
          {milestones?.length === 0 && (
            <p className="text-muted-foreground text-sm">
              マイルストーンが登録されていません。
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
