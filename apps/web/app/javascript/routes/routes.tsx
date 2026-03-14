import { PATH } from '@/routes/paths';
import type { RouteObject } from 'react-router-dom';
import { GoalsNewContent } from '@/components/organisms/content/goal/GoalsNewContent';
import { AppTemplate } from '@/components/template/AppTemplate';
import { HomeContent } from '@/components/organisms/content/HomeContent';
import { GoalDetailContent } from '@/components/organisms/content/goal/GoalDetailContent';
import {GoalEditContent} from "@/components/organisms/content/goal/GoalEditContent";

export const routes: RouteObject[] = [
  {
    path: PATH.top.path,
    element: <AppTemplate />,
    children: [
      {
        index: true,
        element: <HomeContent />,
      },
      {
        path: PATH.goalsNew.path,
        element: <GoalsNewContent />,
      },
      {
        path: PATH.goalDetail.path,
        element: <GoalDetailContent />,
      },
      {
        path: PATH.goalEdit.path,
        element: <GoalEditContent />,
      },
    ],
  },
];
