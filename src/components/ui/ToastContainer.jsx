import { CheckCircle2, Info, AlertCircle, X } from "lucide-react";
const ToastContainer = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null;
  return <div
    aria-live="polite"
    aria-label="Notifications"
    className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2.5rem)] sm:w-auto pointer-events-none"
  >
      {toasts.map((toast) => <div
    key={toast.id}
    role="status"
    className="pointer-events-auto animate-fade-in-up flex items-center gap-3 rounded-xl px-4 py-3 shadow-xl border border-[#2A2A32] bg-[#121216] text-[#F3F2EE]"
  >
          {toast.kind === "success" && <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0" strokeWidth={2} />}
          {toast.kind === "info" && <Info className="w-4 h-4 text-[#FF5C3A] shrink-0" strokeWidth={2} />}
          {toast.kind === "error" && <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" strokeWidth={2} />}
          <span className="text-sm font-medium leading-snug">{toast.message}</span>
          <button
    type="button"
    onClick={() => onDismiss(toast.id)}
    aria-label="Dismiss notification"
    className="ml-auto p-1 rounded-md text-[#9A9891] hover:text-[#F3F2EE] hover:bg-white/10 transition-colors cursor-pointer"
  >
            <X className="w-3.5 h-3.5" strokeWidth={2} />
          </button>
        </div>)}
    </div>;
};
export {
  ToastContainer
};
