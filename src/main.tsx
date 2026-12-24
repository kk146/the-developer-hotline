import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HotlineAudioProvider } from '@/context/HotlineAudioProvider';
import { PortfolioContentProvider } from '@/context/PortfolioContentProvider';
import './index.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <PortfolioContentProvider>
        <HotlineAudioProvider>
          <App />
        </HotlineAudioProvider>
      </PortfolioContentProvider>
    </BrowserRouter>
  </StrictMode>,
);
