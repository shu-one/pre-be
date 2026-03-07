import { PATH } from '@/routes/paths';
import type { RouteObject } from 'react-router-dom';
import { GoalsNewContext } from '@/components/organisms/content/goal/GoalsNewContext';
import { AppTemplate } from '@/components/template/AppTemplate';
import { HomeContext } from '@/components/organisms/content/HomeContext';

export const routes: RouteObject[] = [
  {
    path: PATH.top.path,
    element: <AppTemplate />,
    children: [
      {
        index: true,
        element: <HomeContext />,
      },
      {
        path: PATH.goalsNew.path,
        element: <GoalsNewContext />,
      },
    ],
  },
];
