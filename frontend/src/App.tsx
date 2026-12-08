import { TemaProvider } from './theme/TemaContext';
import AppRoutes from './routes';

function App() {
    return (
        <TemaProvider>
            <AppRoutes />
        </TemaProvider>
    );
}

export default App;