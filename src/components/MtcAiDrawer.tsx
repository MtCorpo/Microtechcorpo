import React from 'react';
import { Bot, X, Send, CheckCircle2, AlertCircle, Loader2, ShieldCheck } from 'lucide-react';
import type { AnalysisRecord, AnalysisResult, FleetEntity } from '../types';

interface MtcAiDrawerProps {
  open: boolean;
  onClose: () => void;
  fleet: FleetEntity[];
  initialEntityId?: string;
  initialTopic?: string;
  onSaveAnalysis?: (record: Omit<AnalysisRecord, 'id' | 'createdAt' | 'authorId'>) => Promise<void>;
  isSignedIn: boolean;
}

export const MtcAiDrawer: React.FC<MtcAiDrawerProps> = ({
  open,
  onClose,
  fleet,
  initialEntityId,
  initialTopic,
  onSaveAnalysis,
  isSignedIn,
}) => {
  const [entityId, setEntityId] = React.useState(initialEntityId || 'MTC-OS');
  const [topic, setTopic] = React.useState(initialTopic || 'Analiza rozwiązania MTC OS');
  const [prompt, setPrompt] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [result, setResult] = React.useState<AnalysisResult | null>(null);
  const [savedMsg, setSavedMsg] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (initialEntityId) setEntityId(initialEntityId);
    if (initialTopic) setTopic(initialTopic);
  }, [initialEntityId, initialTopic]);

  if (!open) return null;

  const selectedEntity = fleet.find((f) => f.id === entityId);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim().length < 3) {
      setError('Opisz krótko problem lub pomysł do analizy.');
      return;
    }

    setLoading(true);
    setError(null);
    setSavedMsg(null);
    setResult(null);

    try {
      const resp = await fetch('/api/mtc-analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          entityId,
          entityName: selectedEntity?.name || entityId,
          topic,
          prompt,
          context: selectedEntity ? `${selectedEntity.compliance} | ${selectedEntity.repo}` : '',
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        throw new Error(data.error || 'Błąd analizy MTC OS.');
      }
      setResult(data as AnalysisResult);

      if (isSignedIn && onSaveAnalysis) {
        try {
          await onSaveAnalysis({
            entityId,
            topic: topic.slice(0, 160),
            prompt: prompt.slice(0, 2000),
            resultSummary: (data.summary || '').slice(0, 5000),
            complianceNote: (data.complianceNote || '').slice(0, 1000),
            recommendation: (data.recommendation || '').slice(0, 1500),
          });
          setSavedMsg('Wynik zapisany w historii Firestore.');
        } catch {
          setSavedMsg('Analiza wykonana (nie udało się zapisać historii).');
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Nie udało się uruchomić analizy.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#052D1D]/45 backdrop-blur-[2px]">
      <div
        className="w-full max-w-lg bg-white h-full shadow-2xl border-l-2 border-[#C8A246] flex flex-col"
        role="dialog"
        aria-modal="true"
        aria-label="Analiza rozwiązań MTC OS"
      >
        {/* Header */}
        <div className="bg-[#08442C] text-white px-5 py-4 flex items-center justify-between border-b border-[#C8A246]/50">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-[#0D593A] border border-[#C8A246]/70 flex items-center justify-center text-[#E2C572]">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-sm leading-tight">MTC OS · Analiza AI Live</div>
              <div className="text-[11px] text-emerald-100/80">Zgodność Zero-Data &amp; 192 rynki</div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded hover:bg-[#0D593A] text-white/90"
            aria-label="Zamknij panel AI"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5 bg-[#F8F9F8]">
          <form onSubmit={handleAnalyze} className="bg-white border border-[#E2E7E4] rounded-xl p-4 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="block space-y-1">
                <span className="text-xs font-semibold text-[#083B26]">Podmiot</span>
                <select
                  value={entityId}
                  onChange={(e) => setEntityId(e.target.value)}
                  className="w-full rounded-lg border border-[#D4DED7] px-3 py-2 text-xs text-[#083B26] bg-white focus:outline-none focus:border-[#08442C]"
                >
                  {fleet.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.id} — {f.name}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-semibold text-[#083B26]">Temat</span>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  maxLength={140}
                  className="w-full rounded-lg border border-[#D4DED7] px-3 py-2 text-xs text-[#083B26] focus:outline-none focus:border-[#08442C]"
                />
              </label>
            </div>

            <label className="block space-y-1">
              <span className="text-xs font-semibold text-[#083B26]">
                Pytanie, projekt lokalu lub wariant licencji do oceny
              </span>
              <textarea
                rows={4}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Np. Oceń uruchomienie lokalu MMT w Krakowie z opcją fallback MK Express oraz wymogi dla repozytorium GitHub..."
                className="w-full rounded-lg border border-[#D4DED7] px-3 py-2 text-xs text-[#083B26] focus:outline-none focus:border-[#08442C]"
              />
            </label>

            {/* Quick prompts */}
            <div className="flex flex-wrap gap-1.5">
              {[
                'Sprawdź fallback Zielona Strefa dla nowego miasta',
                'Audyt paczki GitHub Pages i grafik',
                'Propozycja zmian w licencji F3',
              ].map((sample) => (
                <button
                  key={sample}
                  type="button"
                  onClick={() => setPrompt(sample)}
                  className="text-[11px] px-2.5 py-1 rounded bg-[#EDF2EE] hover:bg-[#DCE5DF] text-[#083B26] transition-colors"
                >
                  {sample}
                </button>
              ))}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-lg bg-[#08442C] hover:bg-[#0D593A] disabled:opacity-60 text-[#E2C572] text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Analizuję w MTC OS...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Uruchom analizę rozwiązania
                </>
              )}
            </button>
          </form>

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-800 flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {result && (
            <div className="bg-white border border-[#C8A246] rounded-xl p-5 space-y-4 text-xs">
              <div className="space-y-1">
                <div className="font-bold text-[#08442C] text-sm">Wniosek analizy MTC OS</div>
                <p className="text-[#22382E] leading-relaxed">{result.summary}</p>
              </div>

              <div className="p-3 rounded-lg bg-[#EDF2EE] border border-[#D4DED7] space-y-1">
                <div className="font-semibold text-[#08442C] inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Uwaga prawna / Zero-Data
                </div>
                <p className="text-[#364A41] leading-relaxed">{result.complianceNote}</p>
              </div>

              <div className="space-y-1">
                <div className="font-bold text-[#083B26]">Rekomendacja wdrożeniowa</div>
                <p className="text-[#364A41] leading-relaxed">{result.recommendation}</p>
              </div>

              {result.checklist?.length > 0 && (
                <div className="space-y-1.5 pt-2 border-t border-[#EDF2EE]">
                  <div className="font-bold text-[#083B26]">Punkty kontrolne</div>
                  <ul className="space-y-1.5">
                    {result.checklist.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-[#364A41]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#08442C] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {savedMsg && (
                <div className="text-[11px] text-[#08442C] font-medium pt-2 border-t border-[#EDF2EE]">
                  {savedMsg}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
