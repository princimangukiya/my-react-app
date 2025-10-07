const config = {
  runMode: import.meta.env.VITE_RUN_MODE,
  apiUrl: import.meta.env.VITE_API_URL,
};

window.config = config;

export default config;
