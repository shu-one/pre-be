import { Link } from 'react-router-dom';
import { PATH } from '@/routes/paths';

export const AppHeader = () => {
  return (
    <header className="border-b">
      <div className="flex h-14 items-center justify-between px-4">
        {/* 左側寄せ */}
        <div className="flex items-center gap-6">
          <Link to={PATH.top.path}>
            <h2 className="scroll-m-20 border-b-2 text-3xl font-semibold tracking-tight first:mt-0">
              Pre Be
            </h2>
          </Link>
        </div>
      </div>
    </header>
  );
};
