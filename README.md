# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:


## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


## Weather app notes

This project includes a simple weather UI that fetches data from OpenWeatherMap.

1. Create a `.env` file at the project root with:

```
VITE_OPENWEATHER_KEY=your_openweather_api_key_here
```

2. Run the dev server:

```
npm install
npm run dev
```

The app supports searching by city, toggling Celsius/Fahrenheit, and geolocation-based detection.
