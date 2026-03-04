import ReactDOM from 'react-dom/client';
import { SessionNewPage } from '@/components/ui/session/SessionNewPage';

document.addEventListener('DOMContentLoaded', () => {
  const element = document.getElementById('root');
  if (element) {
    ReactDOM.createRoot(element).render(<SessionNewPage />);
  }
});
