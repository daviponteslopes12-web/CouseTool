import 'styled-components';
import type { light } from './light';

declare module 'styled-components' {
    export interface DefaultTheme {
        cores: typeof light.cores;
    }
}