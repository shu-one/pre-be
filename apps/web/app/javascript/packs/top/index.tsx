import ReactDOM from 'react-dom/client';
import { TopPage } from '@/components/ui/top/TopPage';

document.addEventListener('DOMContentLoaded', () => {
  const element = document.getElementById('root');
  if (element) {
    ReactDOM.createRoot(element).render(<TopPage />);
  }
});
