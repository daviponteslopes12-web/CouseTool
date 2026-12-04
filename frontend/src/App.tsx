import { ThemeProvider } from 'styled-components';

import { temas } from './theme';
import AppRoutes from './routes';

function App() {
    return (
        <ThemeProvider theme={temas.light}>
            <AppRoutes />
        </ThemeProvider>
    );
}

export default App;