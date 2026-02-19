import { useState } from 'react';
import { Plus, Trash2, Briefcase, MapPin, DollarSign, Clock, Search } from 'lucide-react';
import { Job } from '../data/mockJobs';
import { AddJobOffer } from './AddJobOffer';

type ManageJobsProps = {
  jobs: Job[];
  onAddJob: (job: Omit<Job, 'id'>) => void;
  onDeleteJob: (jobId: string) => void;
};

export function ManageJobs({ jobs, onAddJob, onDeleteJob }: ManageJobsProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');

  const categories = ['All Categories', 'Technology', 'Healthcare', 'Finance', 'Education', 'Engineering', 'Marketing'];

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All Categories' || job.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddJob = (jobData: Omit<Job, 'id'>) => {
    onAddJob(jobData);
    setShowAddModal(false);
  };

  const handleDeleteJob = (jobId: string, jobTitle: string) => {
    if (confirm(`Are you sure you want to delete "${jobTitle}"?`)) {
      onDeleteJob(jobId);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header with Add Button */}
      <div className="bg-card rounded-2xl shadow-lg border border-border p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-foreground mb-1">Manage Job Offers</h2>
            <p className="text-muted-foreground">
              Total: {jobs.length} {jobs.length === 1 ? 'job' : 'jobs'}
            </p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white rounded-xl transition-all shadow-lg hover:shadow-xl"
          >
            <Plus className="w-5 h-5" />
            Add New Job
          </button>
        </div>

        {/* Search and Filter */}
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <input
              type="text"
              placeholder="Search by title or company..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-secondary border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-foreground placeholder:text-muted-foreground"
            />
          </div>

          <div>
            <label className="block text-foreground mb-2 flex items-center gap-2">
              <Briefcase className="w-4 h-4" />
              Filter by Category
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
        </div>
      </div>

      {/* Results */}
      <div className="mb-4">
        <p className="text-muted-foreground">
          Showing {filteredJobs.length} {filteredJobs.length === 1 ? 'job' : 'jobs'}
        </p>
      </div>

      {/* Job List */}
      <div className="space-y-4">
        {filteredJobs.length === 0 ? (
          <div className="bg-card rounded-2xl shadow-lg border border-border p-12 text-center">
            <Briefcase className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
            <h3 className="text-foreground mb-2">No jobs found</h3>
            <p className="text-muted-foreground mb-4">
              {searchTerm || selectedCategory !== 'All Categories' 
                ? 'Try adjusting your search criteria' 
                : 'Start by adding your first job offer'}
            </p>
            {!searchTerm && selectedCategory === 'All Categories' && (
              <button
                onClick={() => setShowAddModal(true)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white rounded-xl transition-all shadow-lg hover:shadow-xl"
              >
                <Plus className="w-5 h-5" />
                Add First Job
              </button>
            )}
          </div>
        ) : (
          filteredJobs.map(job => (
            <div
              key={job.id}
              className="bg-card rounded-2xl shadow-lg border border-border hover:shadow-xl transition-all overflow-hidden"
            >
              <div className="p-6">
                <div className="flex flex-col md:flex-row gap-6">
                  {/* Company Logo */}
                  <div className="flex-shrink-0">
                    <img
                      src={job.logo}
                      alt={job.company}
                      className="w-24 h-24 rounded-xl object-cover border border-border"
                    />
                  </div>

                  {/* Job Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-3">
                      <div className="flex-1 min-w-0">
                        <h3 className="text-foreground mb-1 truncate">{job.title}</h3>
                        <p className="text-muted-foreground">{job.company}</p>
                      </div>
                      <button
                        onClick={() => handleDeleteJob(job.id, job.title)}
                        className="flex items-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-xl transition-colors shadow-md hover:shadow-lg self-start"
                      >
                        <Trash2 className="w-4 h-4" />
                        <span>Delete</span>
                      </button>
                    </div>

                    <p className="text-muted-foreground mb-4 line-clamp-2">{job.description}</p>

                    <div className="flex flex-wrap gap-3">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">{job.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <DollarSign className="w-4 h-4" />
                        <span className="text-sm">{job.salary}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        <span className="text-sm">{job.type}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Briefcase className="w-4 h-4" />
                        <span className="text-sm">{job.category}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mt-4">
                      {job.skills.slice(0, 5).map((skill, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-secondary text-foreground rounded-lg text-sm border border-border"
                        >
                          {skill}
                        </span>
                      ))}
                      {job.skills.length > 5 && (
                        <span className="px-3 py-1 text-muted-foreground text-sm">
                          +{job.skills.length - 5} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add Job Modal */}
      {showAddModal && (
        <AddJobOffer
          onClose={() => setShowAddModal(false)}
          onAdd={handleAddJob}
        />
      )}
    </div>
  );
}
