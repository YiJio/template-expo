// packages
import { useColorScheme } from 'react-native';
// constants
import { themes } from '@/constants/theme';

export const useTheme = () => themes[useColorScheme() === 'dark' ? 'dark' : 'light'];
