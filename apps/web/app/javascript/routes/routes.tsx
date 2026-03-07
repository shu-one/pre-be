import { PATH } from '@/routes/paths';
import type { RouteObject } from 'react-router-dom';
import { HomeContext } from '@/components/organisms/content/HomeContext';

export const routes: RouteObject[] = [
  {
    path: PATH.top.path,
    element: <HomeContext />,
  },
];
