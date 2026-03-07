import { AppHeader } from '@/components/organisms/header/AppHeader';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { routes } from '@/routes/routes';

export const TopPage = () => {
  const router = createBrowserRouter(routes);
  return (
    <>
      <AppHeader></AppHeader>
      <RouterProvider router={router} />
    </>
  );
};
