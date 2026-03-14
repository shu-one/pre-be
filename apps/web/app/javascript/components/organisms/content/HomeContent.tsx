import { type Goal, useGoalsQuery } from '@/hooks/useGoalsQuery';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/atoms/card';
import { useGoalStatusQuery } from '@/hooks/useGoalStatusQuery';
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
  const { data: statuses, isFetching } = useGoalStatusQuery();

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
              <p className="bg-gray-200 p-1">ステータス</p>
              {isFetching ? (
                <Spinner />
              ) : (
                <p className="bg-amber-200 font-black rounded outline-1 p-1">
                  {statuses!.get(props.goal.status) ?? ''}
                </p>
              )}
            </div>
            <div className="flex flex-row gap-3">
              <p className="bg-gray-200 p-1">説明</p>
              <p style={{ whiteSpace: 'pre-wrap' }}>{props.goal.description}</p>
            </div>
          </CardContent>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  );
};

export const HomeContent = () => {
  const { data: goals } = useGoalsQuery({ status: 'IDEA' });

  return (
    <Card>
      <CardHeader>
        <CardTitle>目標一覧</CardTitle>
        <CardDescription>※完了済みの目標は表示されません。</CardDescription>
      </CardHeader>
      <CardContent className="space-y-2">
        {goals ? (
          goals.map((goal) => <GoalListItem goal={goal} />)
        ) : (
          <Spinner />
        )}
      </CardContent>
    </Card>
  );
};
