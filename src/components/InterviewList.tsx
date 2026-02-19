import { Calendar, Clock, Video, Phone, MapPin, Trash2 } from 'lucide-react';

export type Interview = {
  id: string;
  jobId: string;
  jobTitle: string;
  company: string;
  date: Date;
  time: string;
  type: 'video' | 'phone' | 'inperson';
};

type InterviewListProps = {
  interviews: Interview[];
  onDelete: (interviewId: string) => void;
};

export function InterviewList({ interviews, onDelete }: InterviewListProps) {
  const getInterviewIcon = (type: string) => {
    switch (type) {
      case 'video':
        return <Video className="w-5 h-5" />;
      case 'phone':
        return <Phone className="w-5 h-5" />;
      case 'inperson':
        return <MapPin className="w-5 h-5" />;
      default:
        return <Video className="w-5 h-5" />;
    }
  };

  const getInterviewTypeText = (type: string) => {
    switch (type) {
      case 'video':
        return 'Video Call';
      case 'phone':
        return 'Phone Call';
      case 'inperson':
        return 'In-Person';
      default:
        return 'Video Call';
    }
  };

  const sortedInterviews = [...interviews].sort((a, b) => {
    return new Date(a.date).getTime() - new Date(b.date).getTime();
  });

  if (interviews.length === 0) {
    return (
      <div className="bg-card rounded-2xl shadow-lg border border-border p-12 text-center">
        <Calendar className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
        <p className="text-foreground mb-2">No scheduled interviews</p>
        <p className="text-muted-foreground text-sm">Apply to jobs and schedule interviews to see them here</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {sortedInterviews.map(interview => {
        const interviewDate = new Date(interview.date);
        const isUpcoming = interviewDate >= new Date(new Date().setHours(0, 0, 0, 0));
        
        return (
          <div
            key={interview.id}
            className={`bg-card rounded-2xl shadow-lg p-6 border-l-4 transition-all hover:shadow-xl ${
              isUpcoming 
                ? 'border-l-indigo-500' 
                : 'border-l-muted-foreground/30'
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-foreground mb-1">{interview.jobTitle}</h3>
                <p className="text-indigo-600 dark:text-indigo-400 mb-4">{interview.company}</p>
                
                <div className="flex flex-wrap gap-4 text-muted-foreground text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>
                      {interviewDate.toLocaleDateString('en-US', { 
                        weekday: 'short',
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>{interview.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {getInterviewIcon(interview.type)}
                    <span>{getInterviewTypeText(interview.type)}</span>
                  </div>
                </div>
                
                {!isUpcoming && (
                  <span className="inline-block mt-3 px-3 py-1 bg-secondary text-muted-foreground rounded-lg text-xs border border-border">
                    Past Interview
                  </span>
                )}
              </div>
              
              <button
                onClick={() => onDelete(interview.id)}
                className="p-2.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-xl transition-colors border border-transparent hover:border-red-200 dark:hover:border-red-900/50"
                title="Cancel interview"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
