"use client";

import { Download } from "lucide-react";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="flex items-center gap-2 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 px-6 py-3 rounded-xl font-bold transition-all border border-blue-500/20 group"
    >
      <Download size={20} className="group-hover:translate-y-0.5 transition-transform" />
      Baixar PDF
    </button>
  );
}
