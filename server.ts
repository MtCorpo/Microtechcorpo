import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT || 3000);

app.use(express.json({ limit: '2mb' }));

// Shared Gemini client initialized server-side with required telemetry header
function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('Brak klucza GEMINI_API_KEY w środowisku serwera.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

// Health check
app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'MicroTechCorpo MTC OS',
    geminiConfigured: Boolean(process.env.GEMINI_API_KEY),
    githubConfigured: Boolean(process.env.GITHUB_TOKEN),
    githubTarget: {
      owner: process.env.GITHUB_OWNER || 'mtcjodgn',
      repo: process.env.GITHUB_REPO || 'MicroTechCorpo',
      branch: process.env.GITHUB_BRANCH || 'main',
    },
  });
});

// MTC OS AI Solution Analysis endpoint (server-side Gemini Interactions API)
app.post('/api/mtc-analyze', async (req, res) => {
  try {
    const { entityId, entityName, topic, prompt, context } = req.body ?? {};
    if (!prompt || typeof prompt !== 'string' || prompt.trim().length < 3) {
      res.status(400).json({ error: 'Podaj treść zapytania lub problemu do analizy.' });
      return;
    }

    const ai = getGeminiClient();
    const systemInstruction = `Jesteś analitykiem strategicznym i prawnym systemu MTC OS (MicroTechCorpo).
Odpowiadaj zwięźle, konkretnie i rzeczowo po polsku, w ustrukturyzowanym formacie JSON.
Zawsze uwzględniaj realia ekosystemu MicroTechCorpo:
- Zasada Zero-Data (minimalizacja danych osobowych i e-Rx)
- Mechanizm Zielona Strefa / 192 Rynki Fallback (np. MK Express zamiast formatów ograniczonych regulacyjnie)
- Podział na 10 podmiotów (DilloCrocoDillo, Rec Global Eco, MK Fit, Ghost Drive VIP, MMT, MK Express, MTC Logistyka, MTC Work, Dev & RegTech, MTC OS Hub)
- Gotowość wdrożenia lokali oraz czystą konfigurację repozytorium GitHub Pages (base './', .nojekyll, CNAME).`;

    const userInput = `Podmiot: ${entityName || entityId || 'MTC OS Hub'}
Temat analizy: ${topic || 'Analiza rozwiązania'}
Kontekst: ${context ? String(context).slice(0, 1000) : 'Brak dodatkowego kontekstu'}
Pytanie: ${prompt.trim().slice(0, 1800)}`;

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: userInput,
      system_instruction: systemInstruction,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            summary: { type: 'string', description: 'Główny wniosek i ocena wykonalności rozwiązania (2-4 zdania).' },
            complianceNote: { type: 'string', description: 'Uwaga regulacyjna, Zero-Data lub wariant Zielona Strefa / fallback.' },
            recommendation: { type: 'string', description: 'Konkretny plan następnego kroku dla admina lub inwestora.' },
            checklist: {
              type: 'array',
              items: { type: 'string' },
              description: '3-4 krótkie punkty kontrolne do wdrożenia.',
            },
          },
          required: ['summary', 'complianceNote', 'recommendation', 'checklist'],
        },
      },
    });

    const raw = interaction.output_text?.trim() || '{}';
    const parsed = JSON.parse(raw);
    res.json({
      summary: parsed.summary || 'Analiza zakończona.',
      complianceNote: parsed.complianceNote || 'Zachowaj zgodność z polityką Zero-Data.',
      recommendation: parsed.recommendation || 'Zweryfikuj parametry przed publikacją.',
      checklist: Array.isArray(parsed.checklist) ? parsed.checklist : [],
    });
  } catch (err) {
    console.error('MTC OS AI error:', err);
    const message = err instanceof Error ? err.message : 'Błąd połączenia z usługą analizy AI.';
    res.status(502).json({ error: message });
  }
});

// Real GitHub Contents API sync route (uses server-side GITHUB_TOKEN secret)
app.post('/api/github/sync', async (req, res) => {
  try {
    const token = process.env.GITHUB_TOKEN;
    const {
      owner = process.env.GITHUB_OWNER || 'mtcjodgn',
      repo = process.env.GITHUB_REPO || 'MicroTechCorpo',
      branch = process.env.GITHUB_BRANCH || 'main',
      filePath,
      content,
      commitMessage,
    } = req.body ?? {};

    if (!filePath || typeof filePath !== 'string' || !content || typeof content !== 'string') {
      res.status(400).json({ error: 'Wymagane pola: filePath oraz content.' });
      return;
    }

    // Prevent path traversal outside repository
    if (filePath.includes('..') || filePath.startsWith('/')) {
      res.status(400).json({ error: 'Nieprawidłowa ścieżka pliku w repozytorium.' });
      return;
    }

    const cleanOwner = String(owner).replace(/[^a-zA-Z0-9_.\-]/g, '');
    const cleanRepo = String(repo).replace(/[^a-zA-Z0-9_.\-]/g, '');
    const cleanBranch = String(branch).replace(/[^a-zA-Z0-9_./\-]/g, '') || 'main';
    const message = String(commitMessage || `chore(mtc-os): update ${filePath}`).slice(0, 200);

    if (!token) {
      // Return clear status so UI can offer instant file download / manual commit instructions without faking success
      res.status(200).json({
        synced: false,
        mode: 'export_required',
        owner: cleanOwner,
        repo: cleanRepo,
        branch: cleanBranch,
        filePath,
        message: 'Zmienna środowiskowa GITHUB_TOKEN nie jest jeszcze ustawiona na serwerze. Pobierz gotowy plik lub pakiet repozytorium i wypchnij go na GitHub.',
      });
      return;
    }

    const apiUrl = `https://api.github.com/repos/${cleanOwner}/${cleanRepo}/contents/${filePath}`;
    const headers: Record<string, string> = {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'MicroTechCorpo-MTC-OS',
      'Content-Type': 'application/json',
    };

    // Fetch current SHA if file exists
    let existingSha: string | undefined;
    const getResp = await fetch(`${apiUrl}?ref=${encodeURIComponent(cleanBranch)}`, { headers });
    if (getResp.ok) {
      const existingData = (await getResp.json()) as { sha?: string };
      existingSha = existingData.sha;
    }

    const encodedContent = Buffer.from(content, 'utf8').toString('base64');
    const putResp = await fetch(apiUrl, {
      method: 'PUT',
      headers,
      body: JSON.stringify({
        message,
        content: encodedContent,
        branch: cleanBranch,
        ...(existingSha ? { sha: existingSha } : {}),
      }),
    });

    if (!putResp.ok) {
      const errorText = await putResp.text();
      res.status(putResp.status).json({
        synced: false,
        error: `GitHub API (${putResp.status}): ${errorText.slice(0, 300)}`,
      });
      return;
    }

    const putData = (await putResp.json()) as { commit?: { sha?: string; html_url?: string } };
    res.json({
      synced: true,
      mode: 'pushed',
      owner: cleanOwner,
      repo: cleanRepo,
      branch: cleanBranch,
      filePath,
      commitSha: putData.commit?.sha || '',
      commitUrl: putData.commit?.html_url || '',
    });
  } catch (err) {
    console.error('GitHub sync error:', err);
    res.status(500).json({ error: err instanceof Error ? err.message : 'Błąd synchronizacji z GitHub.' });
  }
});

async function startServer() {
  if (process.env.NODE_ENV === 'production') {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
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
    console.log(`MicroTechCorpo MTC OS running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server boot error:', err);
  process.exit(1);
});
