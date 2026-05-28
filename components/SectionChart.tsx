import { ReactNode } from 'react';

export default function SectionChart({ title, children, description }: { title: string, children: ReactNode, description?: string }) {
  return (
    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-sm mb-6">
      <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
      {description && <p className="text-slate-400 text-sm mb-6">{description}</p>}
      <div className="h-80 w-full">
        {children}
      </div>
    </div>
  );
}
