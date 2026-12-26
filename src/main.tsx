import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import {initNativePlatform} from './utils/nativePlatform.ts';

void initNativePlatform();

createRoot(document.getElementById('root')!).render(<App />);
