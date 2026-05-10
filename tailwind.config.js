import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.jsx',
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ['Outfit', ...defaultTheme.fontFamily.sans],
                accent: ['"Playfair Display"', 'serif'],
                mono: ['"JetBrains Mono"', ...defaultTheme.fontFamily.mono],
            },
            colors: {
                primary: {
                    DEFAULT: '#0D2B35',
                    light: '#0F3240',
                    dark: '#091E26',
                },
                secondary: {
                    DEFAULT: '#1A4A5A',
                    light: '#1E5568',
                    dark: '#153D4B',
                },
                accent: {
                    DEFAULT: '#3ECFCF',
                    light: '#52E5E5',
                    dark: '#2BB5B5',
                    muted: 'rgba(62, 207, 207, 0.15)',
                },
                surface: {
                    DEFAULT: '#0A1F28',
                    raised: 'rgba(255, 255, 255, 0.05)',
                    overlay: 'rgba(255, 255, 255, 0.08)',
                    hover: 'rgba(255, 255, 255, 0.10)',
                },
                textmain: '#F0F4F5',
                textmuted: '#8FAAB3',
                success: {
                    DEFAULT: '#2ECC71',
                    muted: 'rgba(46, 204, 113, 0.15)',
                },
                warning: {
                    DEFAULT: '#F39C12',
                    muted: 'rgba(243, 156, 18, 0.15)',
                },
                danger: {
                    DEFAULT: '#E74C3C',
                    muted: 'rgba(231, 76, 60, 0.15)',
                },
                info: {
                    DEFAULT: '#3498DB',
                    muted: 'rgba(52, 152, 219, 0.15)',
                },
            },
            borderRadius: {
                'card': '1rem',
            },
            boxShadow: {
                'glass': '0 8px 32px rgba(0, 0, 0, 0.3)',
                'glass-sm': '0 4px 16px rgba(0, 0, 0, 0.2)',
                'glow': '0 0 20px rgba(62, 207, 207, 0.15)',
                'glow-lg': '0 0 40px rgba(62, 207, 207, 0.25)',
                'inner-glow': 'inset 0 1px 0 rgba(255, 255, 255, 0.05)',
            },
            animation: {
                'fade-in': 'fadeIn 0.3s ease-out',
                'slide-up': 'slideUp 0.3s ease-out',
                'slide-down': 'slideDown 0.3s ease-out',
                'scale-in': 'scaleIn 0.2s ease-out',
                'glow-pulse': 'glowPulse 2s ease-in-out infinite',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { opacity: '0', transform: 'translateY(10px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                slideDown: {
                    '0%': { opacity: '0', transform: 'translateY(-10px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                scaleIn: {
                    '0%': { opacity: '0', transform: 'scale(0.95)' },
                    '100%': { opacity: '1', transform: 'scale(1)' },
                },
                glowPulse: {
                    '0%, 100%': { boxShadow: '0 0 20px rgba(62, 207, 207, 0.1)' },
                    '50%': { boxShadow: '0 0 30px rgba(62, 207, 207, 0.25)' },
                },
            },
        },
    },

    plugins: [forms],
};
