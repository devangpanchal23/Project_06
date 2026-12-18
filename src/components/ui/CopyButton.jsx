import { useState } from "react";
import { Copy } from "lucide-react";
const CopyButton = ({
  text,
  label = "Copy",
  onCopied,
  toastMessage = "Copied to clipboard",
  className = ""
}) => {
  const [copied, setCopied] = useState(false);
  const handleCopy = async () => {
    let copiedOk = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        copiedOk = true;
      }
    } catch {
      copiedOk = false;
    }
    if (!copiedOk) {
      try {
        const el = document.createElement("textarea");
        el.value = text;
        el.setAttribute("readonly", "");
        el.style.position = "fixed";
        el.style.opacity = "0";
        document.body.appendChild(el);
        el.select();
        copiedOk = document.execCommand("copy");
        document.body.removeChild(el);
      } catch {
        copiedOk = false;
      }
    }
    if (copiedOk) {
      setCopied(true);
      onCopied(toastMessage);
      window.setTimeout(() => setCopied(false), 1500);
    } else {
      onCopied("Unable to copy automatically \u2014 select text manually");
    }
  };
  return <button
    type="button"
    onClick={handleCopy}
    aria-label={copied ? `${label} copied` : label}
    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all duration-200 hover:scale-[1.03] active:scale-[0.97] whitespace-nowrap shrink-0 cursor-pointer ${copied ? "bg-[#15803D] dark:bg-[#22C55E] text-white dark:text-[#0A0A0C]" : "bg-[#F2F0EA] dark:bg-[#1A1A20] text-[#141416] dark:text-[#F3F2EE] border border-[#E3E0D8] dark:border-[#2A2A32] hover:border-[#E5482B] dark:hover:border-[#FF5C3A]"} ${className}`}
  >
      {copied ? <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
    d="M5 13l4 4L19 7"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="animate-check-draw"
  />
        </svg> : <Copy className="w-3.5 h-3.5 text-[#E5482B] dark:text-[#FF5C3A]" strokeWidth={1.85} aria-hidden="true" />}
      <span>{copied ? "Copied" : label}</span>
    </button>;
};
export {
  CopyButton
};
