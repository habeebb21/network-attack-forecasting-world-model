import React, { useState } from 'react';
import { Download, Copy, Check, Terminal, FileCode, Shield, Sparkles } from 'lucide-react';

interface CodeExportPanelProps {
  pythonCode: string;
}

export const CodeExportPanel: React.FC<CodeExportPanelProps> = ({ pythonCode }) => {
  const [copied, setCopied] = useState<boolean>(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(pythonCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownload = () => {
    const blob = new Blob([pythonCode], { type: 'text/x-python;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'world_model.py');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white p-6 rounded-xl border border-neutral-200 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-red-700 text-xs font-bold uppercase tracking-wider mb-2 border border-red-200">
              <FileCode className="w-3.5 h-3.5 text-red-600" />
              Complete Single-Script Deliverable
            </div>
            <h2 className="text-2xl font-extrabold text-neutral-900 tracking-tight">
              Standalone <span className="text-orange-600">world_model.py</span> Engine
            </h2>
            <p className="text-neutral-600 text-sm mt-1 max-w-3xl">
              Fully self-contained Python script including the PyTorch World Model, feature engineering pipeline, autoregressive forward rollout, Streamlit dashboard, and benchmark suite — zero external cloud dependencies.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-neutral-300 bg-white hover:bg-neutral-50 text-neutral-800 font-semibold text-xs transition-all shadow-sm active:scale-95"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Copied to Clipboard!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-neutral-600" />
                  <span>Copy Script</span>
                </>
              )}
            </button>

            <button
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold text-xs transition-all shadow-sm hover:shadow active:scale-95"
            >
              <Download className="w-4 h-4" />
              <span>Download world_model.py</span>
            </button>
          </div>
        </div>
      </div>

      {/* Terminal Instructions */}
      <div className="bg-neutral-900 text-neutral-100 p-6 rounded-xl border border-neutral-800 shadow-md">
        <div className="flex items-center gap-2 mb-3">
          <Terminal className="w-4 h-4 text-orange-400" />
          <h3 className="text-sm font-bold text-white tracking-wide">
            Local Setup & Terminal Execution Commands
          </h3>
        </div>

        <div className="space-y-4 text-xs font-mono">
          <div>
            <span className="text-neutral-400 font-sans text-[11px] block mb-1">
              Step 1: Install required dependencies (PyTorch, Streamlit, Scikit-Learn, Plotly)
            </span>
            <div className="p-3 bg-black/60 rounded-lg border border-neutral-800 flex items-center justify-between">
              <span className="text-emerald-400">pip install torch streamlit pandas networkx plotly scikit-learn</span>
            </div>
          </div>

          <div>
            <span className="text-neutral-400 font-sans text-[11px] block mb-1">
              Step 2: Launch the interactive Streamlit offline interface
            </span>
            <div className="p-3 bg-black/60 rounded-lg border border-neutral-800 flex items-center justify-between">
              <span className="text-amber-400">streamlit run world_model.py</span>
            </div>
          </div>
        </div>
      </div>

      {/* Code Viewer */}
      <div className="bg-white rounded-xl border border-neutral-200 shadow-sm overflow-hidden">
        <div className="px-5 py-3 bg-neutral-100 border-b border-neutral-200 flex items-center justify-between">
          <span className="text-xs font-mono font-semibold text-neutral-700">
            world_model.py (Self-Contained Full System)
          </span>
          <span className="text-[11px] text-neutral-500">
            ~450 Lines • Zero External Cloud Dependencies
          </span>
        </div>

        <pre className="p-4 bg-neutral-900 text-neutral-200 text-xs font-mono overflow-x-auto max-h-[500px] leading-relaxed">
          <code>{pythonCode}</code>
        </pre>
      </div>

      {/* Technical Architecture Note */}
      <div className="p-5 bg-orange-50/70 border border-orange-200 rounded-xl text-xs space-y-2">
        <div className="font-bold text-orange-900 flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-orange-600" />
          Why a World Model over XGBoost, Random Forest, or a Static Classifier?
        </div>
        <p className="text-neutral-700 bg-white p-3 rounded-lg border border-orange-100 italic">
          &ldquo;Static classifiers trigger an alert only after an anomaly crosses a threshold — which is already too late during rapid data exfiltration or ransomware encryption. This World Model explicitly learns the <strong>state transition physics</strong> P(S&#x2081; | S&#x2080;) of network sessions. By performing autoregressive <strong>K-step forward rollouts</strong>, it forecasts attack vectors <strong>before</strong> destructive payloads land, giving SOC teams and automated firewalls an actionable window to respond.&rdquo;
        </p>
      </div>
    </div>
  );
};
