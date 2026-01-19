
import React, { useState, useRef, useEffect } from 'react';
import Icon from './Icon';

const FeedbackPopover: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedback.trim()) {
      setError('Please provide some feedback before sending.');
      return;
    }

    setError(null);
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSuccess(true);
    setFeedback('');
  };

  const resetForm = () => {
    setIsSuccess(false);
    setIsOpen(false);
    setError(null);
  };

  return (
    <div className="relative" ref={popoverRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="text-[12px] font-medium text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 transition-colors cursor-pointer"
        aria-expanded={isOpen}
      >
        Feedback
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-3 w-[400px] bg-[#1c1c1c] border border-slate-800 rounded-xl shadow-2xl z-[100] overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
          {!isSuccess ? (
            <form onSubmit={handleSubmit} className="flex flex-col">
              <div className="p-4">
                <div className="relative bg-[#111111] border border-[#2e2e2e] rounded-lg p-3 ring-1 ring-inset ring-white/5 shadow-inner">
                  <textarea
                    autoFocus
                    value={feedback}
                    onChange={(e) => {
                      setFeedback(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="My idea for improving Lumina is..."
                    className="w-full h-32 bg-transparent text-slate-200 text-sm outline-none resize-none placeholder:text-slate-600"
                  />
                </div>
                {error && (
                  <p className="mt-2 text-[10px] text-red-400 font-bold uppercase tracking-widest px-1">
                    {error}
                  </p>
                )}
              </div>

              <div className="px-4 py-3 bg-[#111111]/50 border-t border-slate-800 flex items-center justify-between">
                <button
                  type="button"
                  className="p-2 text-slate-500 hover:text-slate-300 hover:bg-white/5 rounded-lg transition-all"
                  title="Attach image"
                >
                  <Icon name="Image" size={18} />
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex items-center gap-2 px-6 py-1.5 bg-[#00703c] hover:bg-[#008f4c] disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium rounded-lg transition-all shadow-sm"
                >
                  {isSubmitting ? (
                    <>
                      <Icon name="Loader2" size={14} className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    'Send'
                  )}
                </button>
              </div>
            </form>
          ) : (
            <div className="p-8 text-center flex flex-col items-center gap-4 animate-in zoom-in-95 duration-300">
              <div className="w-12 h-12 rounded-full border-2 border-[#00703c] flex items-center justify-center text-[#00703c]">
                <Icon name="Check" size={24} />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-medium text-white tracking-tight">Your feedback has been sent. Thanks!</h3>
                <p className="text-sm text-slate-400 leading-relaxed max-w-[280px] mx-auto">
                  We don't always respond to feedback. If you require assistance, please contact support via the <span className="inline-flex items-center align-middle mx-0.5 mb-0.5"><Icon name="CircleHelp" size={14} /></span> menu instead.
                </p>
              </div>
              <div className="w-full pt-4 flex justify-end">
                <button
                  onClick={resetForm}
                  className="px-6 py-2 bg-[#2e2e2e] hover:bg-slate-700 text-slate-200 text-sm font-medium rounded-lg transition-all"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default FeedbackPopover;
