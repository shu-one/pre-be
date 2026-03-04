import ReactDOM from 'react-dom/client';
import { AccountsNewPage } from '@/components/ui/accounts/AccountsNewPage';

document.addEventListener('DOMContentLoaded', () => {
  const element = document.getElementById('root');
  if (element) {
    ReactDOM.createRoot(element).render(<AccountsNewPage />);
  }
});
