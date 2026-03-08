import { Outlet } from 'react-router-dom';
import { AppHeader } from '@/components/organisms/header/AppHeader';
import { SidebarProvider } from '@/components/atoms/sidebar';
import { AppSideBar } from '@/components/organisms/sidebar/AppSideBar';

export const AppTemplate = () => {
  return (
    <>
      <AppHeader></AppHeader>
      <SidebarProvider>
        <AppSideBar />
        <div className="flex-1 p-4">
          <Outlet />
        </div>
      </SidebarProvider>
    </>
  );
};
