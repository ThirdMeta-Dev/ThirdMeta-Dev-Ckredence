import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';
import questions from './src/questions.json' with { type: 'json' };

// Keep the homepage answers readable even when the React bundle cannot run.
const fallbackQuestions = {
  name: 'homepage-questions',
  transformIndexHtml() {
    const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
    const answers = questions.map(([title, answer]) =>
      `<h2>${escape(title)}</h2><p>${escape(answer)}</p>`
    ).join('');
    return [{
      tag: 'noscript',
      injectTo: 'body',
      children: `<main class="wrap section"><h1>Ckredence Wealth</h1>${answers}<a href="https://ckredencewealth.com/contact-us">Contact us</a></main>`,
    }];
  },
};

export default defineConfig(({ mode }) => {
  const { API_PORT = '3001' } = loadEnv(mode, process.cwd(), 'API_PORT');

  return {
    plugins: [react(), fallbackQuestions],
    server: {
      proxy: {
        '/api': `http://127.0.0.1:${API_PORT}`,
      },
    },
  };
});
