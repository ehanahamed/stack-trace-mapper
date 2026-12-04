import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './ehui/ehui.min.css';
import './ehui/auto-light-dark.min.css';
import Main from './Main.tsx';

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <Main />
    </StrictMode>,
);
