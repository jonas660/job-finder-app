import { MapPin, DollarSign, Clock, CheckCircle } from 'lucide-react';
import { Job } from '../data/mockJobs';

type JobCardProps = {
  job: Job;
  isApplied: boolean;
  onViewDetails: () => void;
};

export function JobCard({ job, isApplied, onViewDetails }: JobCardProps) {
  return (
    <div className="bg-card rounded-2xl shadow-lg border border-border p-6 hover:shadow-xl transition-all hover:scale-[1.01] group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2 flex-wrap">
            <h3 className="text-foreground">{job.title}</h3>
            {isApplied && (
              <span className="flex items-center gap-1 px-3 py-1 bg-green-50 dark:bg-green-950/30 text-green-700 dark:text-green-400 rounded-full text-sm border border-green-200 dark:border-green-900/50">
                <CheckCircle className="w-4 h-4" />
                Applied
              </span>
            )}
          </div>
          <p className="text-indigo-600 dark:text-indigo-400 mb-2">{job.company}</p>
        </div>
        <img
          src={job.logo}
          alt={`${job.company} logo`}
          className="w-24 h-24 object-contain rounded-xl border border-border ml-4"
        />
      </div>

      <div className="flex flex-wrap gap-4 mb-4 text-muted-foreground">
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

      <p className="text-muted-foreground mb-4 line-clamp-2">{job.description}</p>

      <div className="flex flex-wrap gap-2 mb-4">
        {job.skills.slice(0, 4).map((skill, index) => (
          <span
            key={index}
            className="px-3 py-1 bg-secondary text-foreground rounded-lg text-sm border border-border"
          >
            {skill}
          </span>
        ))}
        {job.skills.length > 4 && (
          <span className="px-3 py-1 text-muted-foreground text-sm">
            +{job.skills.length - 4} more
          </span>
        )}
      </div>

      <button
        onClick={onViewDetails}
        className="w-full py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl hover:from-indigo-600 hover:to-purple-700 transition-all shadow-md hover:shadow-lg transform group-hover:-translate-y-0.5"
      >
        View Details
      </button>
    </div>
  );
}