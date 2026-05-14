
import React, { useState } from 'react';
import { Copy, Check, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function CodeBlock({ code, language = 'javascript', fileName, collapsible = false }) {
  const [copied, setCopied] = useState(false);
  const [isExpanded, setIsExpanded] = useState(!collapsible);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const syntaxHighlight = (code) => {
    const keywords = /\b(const|let|var|function|return|if|else|for|while|class|import|export|from|default|async|await|try|catch|new|this)\b/g;
    const strings = /(".*?"|'.*?'|`.*?`)/g;
    const comments = /(\/\/.*$|\/\*[\s\S]*?\*\/)/gm;
    const numbers = /\b(\d+)\b/g;

    return code
      .replace(comments, '<span class="text-muted-foreground italic">$1</span>')
      .replace(strings, '<span class="text-green-400">$1</span>')
      .replace(keywords, '<span class="text-secondary">$1</span>')
      .replace(numbers, '<span class="text-primary">$1</span>');
  };

  return (
    <div className="glass-effect rounded-xl overflow-hidden my-4">
      <div className="flex items-center justify-between px-4 py-2 bg-muted/30 border-b border-border">
        <div className="flex items-center gap-2">
          {fileName && (
            <span className="text-sm font-medium text-muted-foreground">{fileName}</span>
          )}
          <span className="text-xs text-muted-foreground/60">{language}</span>
        </div>
        <div className="flex items-center gap-2">
          {collapsible && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-1.5 rounded-lg hover:bg-muted transition-colors duration-200"
              aria-label={isExpanded ? 'Collapse code' : 'Expand code'}
            >
              {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
          )}
          <button
            onClick={handleCopy}
            className="p-1.5 rounded-lg hover:bg-muted transition-all duration-200 active:scale-95"
            aria-label="Copy code"
          >
            {copied ? (
              <Check size={16} className="text-green-400" />
            ) : (
              <Copy size={16} className="text-muted-foreground" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <pre className="p-4 overflow-x-auto text-sm leading-relaxed">
              <code
                dangerouslySetInnerHTML={{
                  __html: syntaxHighlight(code),
                }}
              />
            </pre>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default CodeBlock;
