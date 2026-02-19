import { X, MapPin, DollarSign, Clock, Calendar, CheckCircle, Building } from 'lucide-react';
import { Job } from '../data/mockJobs';

type JobDetailsProps = {
  job: Job;
  isApplied: boolean;
  onClose: () => void;
  onApply: (jobId: string) => void;
};

export function JobDetails({ job, isApplied, onClose, onApply }: JobDetailsProps) {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
      <div className="bg-card rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-border">
        {/* Header */}
        <div className="sticky top-0 bg-card/95 backdrop-blur-sm border-b border-border p-6 flex items-start justify-between">
          <div className="flex items-start gap-4 flex-1">
            <img
              src={job.logo}
              alt={`${job.company} logo`}
              className="w-28 h-28 object-contain rounded-xl border border-border"
            />
            <div className="flex-1">
              <h2 className="mb-2 text-foreground">{job.title}</h2>
              <p className="text-indigo-600 dark:text-indigo-400 mb-2">{job.company}</p>
              <div className="flex flex-wrap gap-4 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>{job.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4" />
                  <span>{job.salary}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{job.type}</span>
                </div>
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-accent rounded-xl transition-colors"
          >
            <X className="w-6 h-6 text-foreground" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Quick Info */}
          <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-secondary rounded-xl border border-border">
            <div>
              <div className="flex items-center gap-2 text-muted-foreground mb-1">
                <Calendar className="w-4 h-4" />
                <span className="text-sm">Posted</span>
              </div>
              <p className="text-foreground">{job.postedDate}</p>
            </div>
            <div>
              <div className="flex items-center gap-2 text-muted-foreground mb-1">
                <Building className="w-4 h-4" />
                <span className="text-sm">Category</span>
              </div>
              <p className="text-foreground">{job.category}</p>
            </div>
          </div>

          {/* Description */}
          <div className="mb-6">
            <h3 className="mb-3 text-foreground">Job Description</h3>
            <p className="text-muted-foreground mb-4">{job.description}</p>
            <p className="text-muted-foreground">{job.longDescription}</p>
          </div>

          {/* Responsibilities */}
          <div className="mb-6">
            <h3 className="mb-3 text-foreground">Key Responsibilities</h3>
            <ul className="space-y-2">
              {job.responsibilities.map((resp, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 flex-shrink-0"></span>
                  <span className="text-muted-foreground">{resp}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Requirements */}
          <div className="mb-6">
            <h3 className="mb-3 text-foreground">Requirements</h3>
            <ul className="space-y-2">
              {job.requirements.map((req, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 flex-shrink-0"></span>
                  <span className="text-muted-foreground">{req}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Skills */}
          <div className="mb-6">
            <h3 className="mb-3 text-foreground">Required Skills</h3>
            <div className="flex flex-wrap gap-2">
              {job.skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-indigo-50 dark:bg-indigo-950/30 text-indigo-700 dark:text-indigo-400 rounded-xl border border-indigo-200 dark:border-indigo-900/50"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Apply Button */}
          <div className="sticky bottom-0 bg-card/95 backdrop-blur-sm pt-4 border-t border-border">
            {isApplied ? (
              <div className="flex items-center justify-center gap-2 py-3 bg-green-50 dark:bg-green-950/30 text-green-700 dark:text-green-400 rounded-xl border border-green-200 dark:border-green-900/50">
                <CheckCircle className="w-5 h-5" />
                <span>Application Submitted</span>
              </div>
            ) : (
              <button
                onClick={() => onApply(job.id)}
                className="w-full py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl hover:from-indigo-600 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl"
              >
                Apply for this Position
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}