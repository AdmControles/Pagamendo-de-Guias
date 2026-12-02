import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { consultarGuiaUnica20, emitirGuiaOficial } from './server/floripaTributos.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = 3000;

function validateInscricao(input: unknown): string | null {
  if (typeof input !== 'string') return null;
  const trimmed = input.trim();
  if (!trimmed || trimmed.length > 40) return null;
  if (!/^[0-9.\-\s]+$/.test(trimmed)) return null;
  const digits = trimmed.replace(/\D/g, '');
  if (digits.length < 6 || digits.length > 25) return null;
  return trimmed;
}

function validatePositiveInt(input: unknown): number | null {
  if (typeof input !== 'number' || !Number.isInteger(input) || input <= 0) {
    return null;
  }
  return input;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.post('/api/consultar-guia', async (req, res) => {
    const inscricao = validateInscricao(req.body?.inscricao);
    if (!inscricao) {
      res.status(400).json({
        error: 'Informe uma Inscrição Imobiliária válida (apenas dígitos, pontos ou traços).',
      });
      return;
    }

    try {
      const result = await consultarGuiaUnica20(inscricao);
      res.json(result);
    } catch (error) {
      const err = error as Error & { statusCode?: number };
      const status =
        err.statusCode && err.statusCode >= 400 && err.statusCode < 500 ? err.statusCode : 502;
      res.status(status).json({
        error: err.message || 'Falha ao consultar o portal Tributos Floripa.',
      });
    }
  });

  app.post('/api/emitir-guia', async (req, res) => {
    const token = typeof req.body?.token === 'string' ? req.body.token.trim() : '';
    const debitoId = validatePositiveInt(req.body?.debitoId);
    const idConvenio = validatePositiveInt(req.body?.idConvenio);
    const idContribuinte = validatePositiveInt(req.body?.idContribuinte);

    if (!token || token.length > 4096 || !debitoId || !idConvenio || !idContribuinte) {
      res.status(400).json({
        error: 'Parâmetros inválidos para emissão da guia oficial.',
      });
      return;
    }

    try {
      const emissao = await emitirGuiaOficial({
        token,
        debitoId,
        idConvenio,
        idContribuinte,
      });
      res.json(emissao);
    } catch (error) {
      const err = error as Error & { statusCode?: number };
      const status =
        err.statusCode && err.statusCode >= 400 && err.statusCode < 500 ? err.statusCode : 502;
      res.status(status).json({
        error: err.message || 'Não foi possível gerar o boleto oficial agora. Tente em 1 minuto.',
      });
    }
  });

  const distDir = path.resolve(__dirname, 'dist');
  const isProd = process.env.NODE_ENV === 'production' && fs.existsSync(distDir);

  if (isProd) {
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
