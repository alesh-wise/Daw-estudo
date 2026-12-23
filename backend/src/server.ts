import { app } from './app.js'; // Importa a aplicação Express configurada
export const PORT = 3000;

app.listen(PORT, () => {
    console.log(`[Backend] Servidor a correr em http://localhost:${PORT}`)
})