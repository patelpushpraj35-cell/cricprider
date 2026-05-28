import { Lightbulb } from 'lucide-react';

export default function InsightBox({ text }: { text: string }) {
  return (
    <div className="bg-blue-900/20 border border-blue-500/30 p-6 rounded-xl flex items-start space-x-4">
      <div className="bg-blue-500/20 p-2 rounded-full">
        <Lightbulb className="w-6 h-6 text-blue-400" />
      </div>
      <div>
        <h4 className="text-blue-400 font-semibold mb-1">Key Finding</h4>
        <p className="text-slate-300 leading-relaxed">{text}</p>
      </div>
    </div>
  );
}
