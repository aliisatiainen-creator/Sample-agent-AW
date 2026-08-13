import React, { useEffect } from 'react';
import { MessageSquare } from 'lucide-react';

interface DisqusForumProps {
  darkMode?: boolean;
}

export const DisqusForum: React.FC<DisqusForumProps> = ({ darkMode = true }) => {
  useEffect(() => {
    // Check if script is already injected
    const scriptId = 'disqus-embed-script';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;

    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.src = 'https://sample-agent-aw.disqus.com/embed.js';
      script.setAttribute('data-timestamp', (+new Date()).toString());
      script.async = true;
      (document.head || document.body).appendChild(script);
    } else if ((window as any).DISQUS) {
      // Reload DISQUS thread if component remounts
      (window as any).DISQUS.reset({
        reload: true,
      });
    }
  }, []);

  return (
    <section
      className={`w-full p-6 border font-mono ${
        darkMode ? 'bg-[#09090B] border-[#27272A] text-white' : 'bg-white border-[#D4D4D8] text-[#18181B]'
      }`}
    >
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[#27272A]">
        <MessageSquare className="w-5 h-5 text-emerald-400" />
        <h3 className="text-sm font-bold uppercase tracking-wider">
          MARKET DISCUSSION FORUM
        </h3>
        <span className="text-[10px] text-[#A1A1AA] uppercase tracking-widest border border-[#3F3F46] px-2 py-0.5 bg-[#18181B]">
          POWERED BY DISQUS
        </span>
      </div>

      <div className="bg-[#18181B] p-4 border border-[#27272A] min-h-[300px]">
        {/* Disqus thread container */}
        <div id="disqus_thread" className="w-full" />
        <noscript>
          Please enable JavaScript to view the{' '}
          <a href="https://disqus.com/?ref_noscript" className="text-emerald-400 underline">
            comments powered by Disqus.
          </a>
        </noscript>
      </div>
    </section>
  );
};
