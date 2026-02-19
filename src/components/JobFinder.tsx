import { useState, useEffect } from 'react';
import { LogOut, Search, Briefcase, MapPin, Globe, Calendar, Settings } from 'lucide-react';
import { JobCard } from './JobCard';
import { JobDetails } from './JobDetails';
import { ResumeUpload } from './ResumeUpload';
import { ScheduleInterview } from './ScheduleInterview';
import { InterviewList, Interview } from './InterviewList';
import { EmailNotification } from './EmailNotification';
import { ThemeToggle } from './ThemeToggle';
import { ManageJobs } from './ManageJobs';
import { mockJobs, Job } from '../data/mockJobs';

type User = {
  id: string;
  email: string;
  name: string;
};

type JobFinderProps = {
  user: User;
  onLogout: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
};

export function JobFinder({ user, onLogout, isDark, onToggleTheme }: JobFinderProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedLocation, setSelectedLocation] = useState('All Locations');
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [appliedJobs, setAppliedJobs] = useState<Set<string>>(new Set());
  const [showResumeUpload, setShowResumeUpload] = useState(false);
  const [showScheduler, setShowScheduler] = useState(false);
  const [jobToSchedule, setJobToSchedule] = useState<Job | null>(null);
  const [interviews, setInterviews] = useState<Interview[]>([]);
  const [activeTab, setActiveTab] = useState<'jobs' | 'interviews' | 'manage'>('jobs');
  const [emailNotification, setEmailNotification] = useState<{
    show: boolean;
    type: 'application' | 'interview';
    jobTitle: string;
    company: string;
    details?: any;
  } | null>(null);
  const [jobs, setJobs] = useState<Job[]>([]);

  // Load jobs from localStorage on mount, fallback to mockJobs
  useEffect(() => {
    const savedJobs = localStorage.getItem('jobOffers');
    if (savedJobs) {
      setJobs(JSON.parse(savedJobs));
    } else {
      setJobs(mockJobs);
      localStorage.setItem('jobOffers', JSON.stringify(mockJobs));
    }
  }, []);

  // Save jobs to localStorage whenever they change
  useEffect(() => {
    if (jobs.length > 0) {
      localStorage.setItem('jobOffers', JSON.stringify(jobs));
    }
  }, [jobs]);

  const categories = ['All Categories', 'Technology', 'Healthcare', 'Finance', 'Education', 'Engineering', 'Marketing'];
  const locations = ['All Locations', 'United States', 'United Kingdom', 'Germany', 'Canada', 'Australia', 'Singapore', 'Remote'];

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All Categories' || job.category === selectedCategory;
    const matchesLocation = selectedLocation === 'All Locations' || job.location === selectedLocation;
    
    return matchesSearch && matchesCategory && matchesLocation;
  });

  const handleApply = (jobId: string) => {
    setAppliedJobs(new Set([...appliedJobs, jobId]));
    const job = jobs.find(j => j.id === jobId);
    if (job) {
      setJobToSchedule(job);
      setShowResumeUpload(true);
      setSelectedJob(null);
    }
  };

  const handleResumeUpload = (fileName: string, fileSize: number) => {
    setShowResumeUpload(false);
    
    // Show email notification for application
    if (jobToSchedule) {
      setEmailNotification({
        show: true,
        type: 'application',
        jobTitle: jobToSchedule.title,
        company: jobToSchedule.company
      });
    }
    
    // Show interview scheduler
    setShowScheduler(true);
  };

  const handleScheduleInterview = (jobId: string, date: Date, time: string, type: string) => {
    const job = jobs.find(j => j.id === jobId);
    if (job) {
      const newInterview: Interview = {
        id: Date.now().toString(),
        jobId,
        jobTitle: job.title,
        company: job.company,
        date,
        time,
        type: type as 'video' | 'phone' | 'inperson'
      };
      setInterviews([...interviews, newInterview]);
      
      // Show email notification for interview
      setEmailNotification({
        show: true,
        type: 'interview',
        jobTitle: job.title,
        company: job.company,
        details: {
          date: date.toLocaleDateString('en-US', { 
            weekday: 'long', 
            month: 'long', 
            day: 'numeric',
            year: 'numeric'
          }),
          time: time,
          interviewType: type
        }
      });
    }
  };

  const handleDeleteInterview = (interviewId: string) => {
    setInterviews(interviews.filter(i => i.id !== interviewId));
  };

  const handleAddJob = (jobData: Omit<Job, 'id'>) => {
    const newJob: Job = {
      ...jobData,
      id: Date.now().toString()
    };
    setJobs([newJob, ...jobs]);
  };

  const handleDeleteJob = (jobId: string) => {
    setJobs(jobs.filter(j => j.id !== jobId));
    // Also remove from applied jobs if it was applied
    if (appliedJobs.has(jobId)) {
      const newAppliedJobs = new Set(appliedJobs);
      newAppliedJobs.delete(jobId);
      setAppliedJobs(newAppliedJobs);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-40 backdrop-blur-sm bg-card/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-2.5 rounded-xl shadow-lg">
                <Globe className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-foreground">Global Work International</h1>
                <p className="text-muted-foreground text-sm">Find your dream job worldwide</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
              <div className="hidden sm:block text-right">
                <p className="text-foreground">{user.name}</p>
                <p className="text-sm text-muted-foreground">{user.email}</p>
              </div>
              <button
                onClick={onLogout}
                className="flex items-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-xl transition-all shadow-md hover:shadow-lg"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="mb-6 flex gap-2">
          <button
            onClick={() => setActiveTab('jobs')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all ${
              activeTab === 'jobs'
                ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg'
                : 'bg-card text-muted-foreground hover:bg-accent border border-border'
            }`}
          >
            <Briefcase className="w-5 h-5" />
            <span>Job Search</span>
          </button>
          <button
            onClick={() => setActiveTab('interviews')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all relative ${
              activeTab === 'interviews'
                ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg'
                : 'bg-card text-muted-foreground hover:bg-accent border border-border'
            }`}
          >
            <Calendar className="w-5 h-5" />
            <span>My Interviews</span>
            {interviews.length > 0 && (
              <span className="absolute -top-1 -right-1 px-2 py-0.5 bg-red-500 text-white rounded-full text-xs">
                {interviews.length}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('manage')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all ${
              activeTab === 'manage'
                ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg'
                : 'bg-card text-muted-foreground hover:bg-accent border border-border'
            }`}
          >
            <Settings className="w-5 h-5" />
            <span>Manage Jobs</span>
          </button>
        </div>

        {activeTab === 'jobs' ? (
          <>
            {/* Search and Filters */}
            <div className="bg-card rounded-2xl shadow-lg border border-border p-6 mb-6">
              <div className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search jobs by title, company, or keywords..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3.5 bg-secondary border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-foreground placeholder:text-muted-foreground"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-foreground mb-2 flex items-center gap-2">
                      <Briefcase className="w-4 h-4" />
                      Category
                    </label>
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="w-full px-4 py-3 bg-secondary border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-foreground"
                    >
                      {categories.map(category => (
                        <option key={category} value={category}>{category}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-foreground mb-2 flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      Location
                    </label>
                    <select
                      value={selectedLocation}
                      onChange={(e) => setSelectedLocation(e.target.value)}
                      className="w-full px-4 py-3 bg-secondary border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-foreground"
                    >
                      {locations.map(location => (
                        <option key={location} value={location}>{location}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Results Count */}
            <div className="mb-4">
              <p className="text-muted-foreground">
                Showing {filteredJobs.length} {filteredJobs.length === 1 ? 'job' : 'jobs'}
              </p>
            </div>

            {/* Job Listings */}
            <div className="grid grid-cols-1 gap-4">
              {filteredJobs.length === 0 ? (
                <div className="bg-card rounded-2xl shadow-lg border border-border p-12 text-center">
                  <Briefcase className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                  <h3 className="text-foreground mb-2">No jobs found</h3>
                  <p className="text-muted-foreground">Try adjusting your search criteria</p>
                </div>
              ) : (
                filteredJobs.map(job => (
                  <JobCard
                    key={job.id}
                    job={job}
                    isApplied={appliedJobs.has(job.id)}
                    onViewDetails={() => setSelectedJob(job)}
                  />
                ))
              )}
            </div>
          </>
        ) : activeTab === 'interviews' ? (
          <>
            {/* Interviews List */}
            <div className="mb-6">
              <h2 className="text-foreground mb-2">Scheduled Interviews</h2>
              <p className="text-muted-foreground">
                {interviews.length === 0 
                  ? 'No interviews scheduled yet'
                  : `You have ${interviews.length} scheduled ${interviews.length === 1 ? 'interview' : 'interviews'}`
                }
              </p>
            </div>
            <InterviewList interviews={interviews} onDelete={handleDeleteInterview} />
          </>
        ) : (
          <>
            {/* Manage Jobs */}
            <ManageJobs jobs={jobs} onAddJob={handleAddJob} onDeleteJob={handleDeleteJob} />
          </>
        )}
      </div>

      {/* Job Details Modal */}
      {selectedJob && (
        <JobDetails
          job={selectedJob}
          isApplied={appliedJobs.has(selectedJob.id)}
          onClose={() => setSelectedJob(null)}
          onApply={handleApply}
        />
      )}

      {/* Resume Upload Modal */}
      {showResumeUpload && jobToSchedule && (
        <ResumeUpload
          jobTitle={jobToSchedule.title}
          company={jobToSchedule.company}
          onClose={() => {
            setShowResumeUpload(false);
            setJobToSchedule(null);
          }}
          onUploadComplete={handleResumeUpload}
        />
      )}

      {/* Schedule Interview Modal */}
      {showScheduler && jobToSchedule && (
        <ScheduleInterview
          job={jobToSchedule}
          onClose={() => {
            setShowScheduler(false);
            setJobToSchedule(null);
          }}
          onSchedule={handleScheduleInterview}
        />
      )}

      {/* Email Notification Modal */}
      {emailNotification && (
        <EmailNotification
          type={emailNotification.type}
          jobTitle={emailNotification.jobTitle}
          company={emailNotification.company}
          details={emailNotification.details}
          onClose={() => setEmailNotification(null)}
        />
      )}
    </div>
  );
}