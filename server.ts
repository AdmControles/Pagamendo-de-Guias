import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  baixarFloripaPdfBuffer,
  consultarGuiaUnica20,
  emitirGuiaOficial,
  emitirGuiaUnificadaOficial,
} from './server/floripaTributos.ts';
import {
  baixarOxyPdfBuffer,
  consultarCampoGrande,
  consultarDuqueDeCaxias,
  consultarGaurama,
  consultarMariopolis,
  consultarMedianeira,
  consultarMirassolDOeste,
  consultarNazarePaulista,
  consultarParanagua,
  consultarSerafinaCorrea,
  emitirBoletoOxy,
} from './server/municipiosConectores.ts';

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

  app.post('/api/emitir-guia-unificada', async (req, res) => {
    const token = typeof req.body?.token === 'string' ? req.body.token.trim() : '';
    const idConvenio = validatePositiveInt(req.body?.idConvenio);
    const idContribuinte = validatePositiveInt(req.body?.idContribuinte);
    const idsDebitos = Array.isArray(req.body?.idsDebitos)
      ? (req.body.idsDebitos as unknown[])
          .map((item) => validatePositiveInt(item))
          .filter((item): item is number => item !== null)
      : [];

    if (!token || token.length > 4096 || !idConvenio || !idContribuinte || idsDebitos.length < 2) {
      res.status(400).json({
        error: 'Parâmetros inválidos para emissão da guia unificada.',
      });
      return;
    }

    try {
      const emissao = await emitirGuiaUnificadaOficial({
        token,
        idsDebitos,
        idConvenio,
        idContribuinte,
      });
      res.json(emissao);
    } catch (error) {
      const err = error as Error & { statusCode?: number };
      const status =
        err.statusCode && err.statusCode >= 400 && err.statusCode < 500 ? err.statusCode : 502;
      res.status(status).json({
        error: err.message || 'Não foi possível gerar a guia unificada agora. Tente em 1 minuto.',
      });
    }
  });

  app.get('/api/floripa-pdf/:execucaoId', async (req, res) => {
    const execucaoId = typeof req.params.execucaoId === 'string' ? req.params.execucaoId.trim() : '';
    const rawName = typeof req.query.filename === 'string' ? req.query.filename : 'guia-floripa.pdf';
    const safeName = rawName.replace(/[^a-zA-Z0-9._-]/g, '_').replace(/\.pdf$/i, '') + '.pdf';

    try {
      const pdfBuffer = await baixarFloripaPdfBuffer(execucaoId);
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename="${safeName}"`);
      res.send(pdfBuffer);
    } catch (error) {
      const err = error as Error & { statusCode?: number };
      const status =
        err.statusCode && err.statusCode >= 400 && err.statusCode < 500 ? err.statusCode : 502;
      res.status(status).json({
        error: err.message || 'Não foi possível baixar o arquivo PDF oficial.',
      });
    }
  });

  app.post('/api/emitir-boleto-municipio', async (req, res) => {
    const cityId = typeof req.body?.cityId === 'string' ? req.body.cityId.trim() : '';
    const cadastro = typeof req.body?.cadastro === 'string' ? req.body.cadastro.trim() : '';
    const idDebito =
      req.body?.idDebito !== undefined ? validatePositiveInt(req.body.idDebito) ?? undefined : undefined;
    const guiaRecolhimento =
      typeof req.body?.guiaRecolhimento === 'string' ? req.body.guiaRecolhimento.trim() : undefined;

    if (!cityId || !cadastro || cadastro.length > 40 || !/^[0-9A-Za-z.\-/\s]+$/.test(cadastro)) {
      res.status(400).json({
        error: 'Parâmetros inválidos para emissão de boleto municipal.',
      });
      return;
    }

    try {
      const emissao = await emitirBoletoOxy({
        cityId,
        cadastro,
        idDebito,
        guiaRecolhimento,
      });
      res.json(emissao);
    } catch (error) {
      const err = error as Error & { statusCode?: number };
      const status =
        err.statusCode && err.statusCode >= 400 && err.statusCode < 500 ? err.statusCode : 502;
      res.status(status).json({
        error: err.message || 'Falha ao gerar o boleto oficial no portal municipal.',
      });
    }
  });

  app.get('/api/oxy-pdf', async (req, res) => {
    const cityId = typeof req.query.cityId === 'string' ? req.query.cityId.trim() : '';
    const url = typeof req.query.url === 'string' ? req.query.url.trim() : '';
    const rawName = typeof req.query.filename === 'string' ? req.query.filename : 'boleto-municipal.pdf';
    const safeName = rawName.replace(/[^a-zA-Z0-9._-]/g, '_').replace(/\.pdf$/i, '') + '.pdf';

    if (!cityId || !url) {
      res.status(400).json({ error: 'Parâmetros inválidos para download do PDF.' });
      return;
    }

    try {
      const pdfBuffer = await baixarOxyPdfBuffer(cityId, url);
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename="${safeName}"`);
      res.send(pdfBuffer);
    } catch (error) {
      const err = error as Error & { statusCode?: number };
      const status =
        err.statusCode && err.statusCode >= 400 && err.statusCode < 500 ? err.statusCode : 502;
      res.status(status).json({
        error: err.message || 'Não foi possível baixar o arquivo PDF do boleto.',
      });
    }
  });

  app.post('/api/consultar-municipio', async (req, res) => {
    const cityId = typeof req.body?.cityId === 'string' ? req.body.cityId.trim() : '';
    const rawIdent =
      typeof req.body?.identificador === 'string' ? req.body.identificador.trim() : '';
    const rawList = Array.isArray(req.body?.identificadores)
      ? (req.body.identificadores as unknown[])
          .filter((item): item is string => typeof item === 'string')
          .map((item) => item.trim())
          .filter((item) => item.length > 0 && item.length <= 40 && /^[0-9A-Za-z.\-/\s]+$/.test(item))
          .slice(0, 80)
      : undefined;

    if (!cityId || !rawIdent || rawIdent.length > 40 || !/^[0-9A-Za-z.\-/\s]+$/.test(rawIdent)) {
      res.status(400).json({
        error: 'Informe um município e um identificador (Cadastro ou CPF/CNPJ) válidos.',
      });
      return;
    }

    try {
      if (cityId === 'duque-de-caxias-rj') {
        const result = await consultarDuqueDeCaxias(rawIdent);
        res.json(result);
        return;
      }
      if (cityId === 'gaurama-rs') {
        const result = await consultarGaurama(rawIdent);
        res.json(result);
        return;
      }
      if (cityId === 'campo-grande-ms') {
        const result = await consultarCampoGrande(rawIdent);
        res.json(result);
        return;
      }
      if (cityId === 'paranagua-pr') {
        const result = await consultarParanagua(rawIdent, rawList);
        res.json(result);
        return;
      }
      if (cityId === 'medianeira-pr') {
        const result = await consultarMedianeira(rawIdent, rawList);
        res.json(result);
        return;
      }
      if (cityId === 'serafina-correa-rs') {
        const result = await consultarSerafinaCorrea(rawIdent, rawList);
        res.json(result);
        return;
      }
      if (cityId === 'mirassol-d-oeste-mt') {
        const result = await consultarMirassolDOeste(rawIdent, rawList);
        res.json(result);
        return;
      }
      if (cityId === 'mariopolis-pr') {
        const result = await consultarMariopolis(rawIdent);
        res.json(result);
        return;
      }
      if (cityId === 'nazare-paulista-sp') {
        const result = await consultarNazarePaulista(rawIdent);
        res.json(result);
        return;
      }
      res.status(404).json({
        error: 'Este município ainda não possui conector ao vivo habilitado.',
      });
    } catch (error) {
      const err = error as Error;
      res.status(502).json({
        error: err.message || 'Falha ao consultar o portal municipal.',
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
