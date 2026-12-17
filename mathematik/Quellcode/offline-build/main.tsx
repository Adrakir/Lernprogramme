import {Fehlergrenze} from '../app/fehlergrenze';
import {createRoot} from 'react-dom/client';
import '../app/globals.css';
import App from '../app/page';
createRoot(document.getElementById('root')!).render(<Fehlergrenze><App/></Fehlergrenze>);
