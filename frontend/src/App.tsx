import { ThemeProvider } from 'styled-components';

import { temas } from './theme';
import Home from './pages/Home';

function App() {
    return (
        <ThemeProvider theme={temas.light}>
            <Home />
        </ThemeProvider>
    );
}

export default App;