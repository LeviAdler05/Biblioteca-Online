const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'Servidor de teste funcionando',
    timestamp: new Date().toISOString()
  });
});

// Rota simples de teste
app.get('/api/test', (req, res) => {
  res.json({
    success: true,
    message: 'API de teste funcionando'
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor de teste rodando na porta ${PORT}`);
  console.log(`🏥 Health Check: http://localhost:${PORT}/health`);
  console.log(`🧪 Teste API: http://localhost:${PORT}/api/test`);
});
