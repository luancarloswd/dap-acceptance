import { buildApp } from './app.js';

const port = Number(process.env.PORT ?? 3300);
buildApp().listen({ port, host: '127.0.0.1' }).then(() => console.log(`api on ${port}`));
