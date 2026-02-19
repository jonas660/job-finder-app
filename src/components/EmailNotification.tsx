import { Mail, CheckCircle, X } from 'lucide-react';
import { useEffect } from 'react';

type EmailNotificationProps = {
  type: 'application' | 'interview';
  jobTitle: string;
  company: string;
  onClose: () => void;
  details?: {
    date?: string;
    time?: string;
    interviewType?: string;
  };
};

export function EmailNotification({ type, jobTitle, company, onClose, details }: EmailNotificationProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 5000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed top-4 right-4 z-50 animate-in slide-in-from-top duration-300">
      <div className="bg-card rounded-2xl shadow-2xl border border-border p-4 max-w-md">
        <div className="flex items-start gap-3">
          <div className="p-2 bg-green-50 dark:bg-green-950/30 rounded-lg">
            {type === 'application' ? (
              <Mail className="w-5 h-5 text-green-600 dark:text-green-400" />
            ) : (
              <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-foreground mb-1">Email Confirmation Sent!</h3>
            {type === 'application' ? (
              <p className="text-muted-foreground text-sm">
                Application confirmation for <strong>{jobTitle}</strong> at <strong>{company}</strong> has been sent to your email.
              </p>
            ) : (
              <p className="text-muted-foreground text-sm">
                Interview scheduled for <strong>{jobTitle}</strong> at <strong>{company}</strong> on {details?.date} at {details?.time}.
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-accent rounded-lg transition-colors"
          >
            <X className="w-4 h-4 text-foreground" />
          </button>
        </div>
      </div>
    </div>
  );
}
