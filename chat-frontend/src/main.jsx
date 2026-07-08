import '@mantine/core/styles.css';
import '@mantine/notifications/styles.css'; // si tu as installé notifications
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createTheme, MantineProvider } from '@mantine/core';
import { Notifications } from '@mantine/notifications';

const theme = createTheme({
  primaryColor: 'violet', // couleur principale
  fontFamily: 'Inter, sans-serif',
  defaultRadius: 'md',    // bord arrondi par défaut
  colors: {

    // tu peux ajouter tes propres couleurs ici
  },
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MantineProvider theme={theme}>
     
        <Notifications position='top-right' />
        <App />
    </MantineProvider>

  </StrictMode>,
)
