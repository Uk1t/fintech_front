/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            screens: {
                "1.5xl": "1440px",
            },
            colors: {
                "main-bg": "#0A0A0A",
                "dop-bg": "#1B1A1A",
                "gray50-bg": "#212020",
                "gray100": "#3B3939",
                "gray50": "#D5D7DF",
                "white-t": "#FFF8F2",
                "purple-b": "#9A36FF",
                "blue-b": "#0146F9",
                "gradient-btn": "linear-gradient(97.87deg, rgba(2, 70, 249, 0.6) -10.37%, #4A4A4A 56.14%, rgba(155, 54, 255, 0.6) 108.61%)",
                "purple-grd": "linear-gradient(90deg, rgba(134,2,249,0.6) 41%, rgba(47,2,249,0.6) 100%)"
            },
            fontSize: {
                "h1": ['56px', '120%'],
                "h2": ['40px', '120%'],
                "h3": ['20px', '120%'],
                "t1": ['24px', '130%'],
                "t2": ['16px', '130%'],
                "t3": ['14px', '130%'],
                "a1": ['16px', '120%'],
                "a2": ['48px', '120%'],
            },
            fontFamily: {
                //sans: ['Figtree', ...defaultTheme.fontFamily.sans],
                "over": ['Font Over', 'sans-serif'],
                "ibm": ['IBM_Plex_Mono', 'serif']
            },
            container: {
                center: true,
                // padding: "24px",
                screens: {
                    sm: "600px",
                    md: "720px",
                    lg: "976px",
                    xl: "1232px",
                    "1.5xl": "1440px",
                    "2xl": "1600px",
                },
                padding: {
                    DEFAULT: '0.5rem',
                    sm: '2rem',
                    lg: '1.5rem',
                    xl: '1.55rem',
                    '2xl': '1.5rem',
                },
            },
        },
    },
    plugins: [],
};
