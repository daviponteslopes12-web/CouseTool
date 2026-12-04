import { ThemeProvider } from 'styled-components';
import { temas } from './theme';
import Navbar from './components/Navbar';

function App() {
    return (
        <ThemeProvider theme={temas.light}>
            <Navbar />
        </ThemeProvider>
    );
}

export default App;