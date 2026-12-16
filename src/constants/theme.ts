// design tokens, the app version of root.css and theme.css
export const spacing = { 1: 4, 2: 8, 3: 12, 4: 16, 6: 24, 8: 32 } as const;
export const radius = { small: 8, large: 16 } as const;
export const fontSize = { small: 14, body: 16, title: 28 } as const;

export const themes = {
	light: { background: '#ffffff', surface: '#f2f2f4', text: '#111111', textSecondary: '#666666', border: '#dddddd', brand: '#2563eb', onBrand: '#ffffff', danger: '#dc2626' },
	dark: { background: '#0b0b0d', surface: '#1c1c20', text: '#f4f4f5', textSecondary: '#a1a1aa', border: '#333338', brand: '#3b82f6', onBrand: '#ffffff', danger: '#f87171' },
};

export type Theme = typeof themes.light;
