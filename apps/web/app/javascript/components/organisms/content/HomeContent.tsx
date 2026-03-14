import { type Goal, useGetGoals } from '@/hooks/useGetGoals';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/atoms/card';
import { useEffect, useState } from 'react';
import { useGetGoalStatus } from '@/hooks/useGetGoalStatus';
import { Spinner } from '@/components/atoms/spinner';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/atoms/collapsible';
import { Button } from '@/components/atoms/button';
import { ChevronsUpDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PATH } from '@/routes/paths';

const GoalListItem = (props: { goal: Goal }) => {
  const [statusMap, setStatusMap] = useState<Map<string, string>>(new Map());
  const { data: statuses, isFetching } = useGetGoalStatus();

  useEffect(() => {
    if (statuses) {
      const map = new Map(
        statuses.map((status) => [status.code, status.display_name]),
      );
      setStatusMap(map);
    }
  }, [statuses]);

  return (
    <Card>
      <Collapsible>
        <CardHeader>
          <div className="flex items-center justify-between">
            <Link to={PATH.goalDetail.build(props.goal.goal_no)}>
              <h3 className="scroll-m-20 pb-2 text-xl">{props.goal.title}</h3>
            </Link>
            <CollapsibleTrigger asChild>
              <Button variant="ghost" size="icon" className="size-8">
                <ChevronsUpDown />
              </Button>
            </CollapsibleTrigger>
          </div>
        </CardHeader>
        <CollapsibleContent>
          <CardContent className="pt-2 space-y-2">
            <div className="flex flex-row gap-3">
              <p className="border-b">ステータス</p>
              {isFetching ? (
                <Spinner />
              ) : (
                <p className="bg-amber-200">
                  {statusMap.get(props.goal.status) ?? ''}
                </p>
              )}
            </div>
            <div className="flex flex-row gap-3">
              <p className="border-b">説明</p>
              <p style={{ whiteSpace: 'pre-wrap' }}>{props.goal.description}</p>
            </div>
          </CardContent>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  );
};

export const HomeContent = () => {
  const { data: goals, isFetching } = useGetGoals({ status: 'IDEA' });

  useEffect(() => {
    console.log('useEffect');
    console.log(goals);
    console.log(isFetching);
  }, [goals, isFetching]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>目標一覧</CardTitle>
        <CardDescription>※完了済みの目標は表示されません。</CardDescription>
      </CardHeader>
      <CardContent>
        {goals ? (
          goals.map((goal) => <GoalListItem goal={goal} />)
        ) : (
          <Spinner />
        )}
      </CardContent>
    </Card>
  );
};
