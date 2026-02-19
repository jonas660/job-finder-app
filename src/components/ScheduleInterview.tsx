import { useState } from 'react';
import { X, Calendar as CalendarIcon, Clock } from 'lucide-react';
import { Calendar } from './Calendar';
import { Job } from '../data/mockJobs';

type ScheduleInterviewProps = {
  job: Job;
  onClose: () => void;
  onSchedule: (jobId: string, date: Date, time: string, type: string) => void;
};

export function ScheduleInterview({ job, onClose, onSchedule }: ScheduleInterviewProps) {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState('');
  const [interviewType, setInterviewType] = useState('video');

  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM',
    '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM'
  ];

  const handleSchedule = () => {
    if (selectedDate && selectedTime) {
      onSchedule(job.id, selectedDate, selectedTime, interviewType);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
      <div className="bg-card rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-border">
        <div className="sticky top-0 bg-card/95 backdrop-blur-sm border-b border-border p-6 flex items-center justify-between">
          <div>
            <h2 className="mb-1 text-foreground">Schedule Interview</h2>
            <p className="text-muted-foreground">{job.title} at {job.company}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-accent rounded-xl transition-colors"
          >
            <X className="w-6 h-6 text-foreground" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Interview Type */}
          <div>
            <label className="block text-foreground mb-3">Interview Type</label>
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => setInterviewType('video')}
                className={`p-3 border-2 rounded-xl transition-all ${
                  interviewType === 'video'
                    ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/30 text-indigo-700 dark:text-indigo-400'
                    : 'border-border bg-secondary hover:bg-accent text-foreground'
                }`}
              >
                Video Call
              </button>
              <button
                onClick={() => setInterviewType('phone')}
                className={`p-3 border-2 rounded-xl transition-all ${
                  interviewType === 'phone'
                    ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/30 text-indigo-700 dark:text-indigo-400'
                    : 'border-border bg-secondary hover:bg-accent text-foreground'
                }`}
              >
                Phone Call
              </button>
              <button
                onClick={() => setInterviewType('inperson')}
                className={`p-3 border-2 rounded-xl transition-all ${
                  interviewType === 'inperson'
                    ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/30 text-indigo-700 dark:text-indigo-400'
                    : 'border-border bg-secondary hover:bg-accent text-foreground'
                }`}
              >
                In-Person
              </button>
            </div>
          </div>

          {/* Calendar */}
          <div>
            <label className="block text-foreground mb-3 flex items-center gap-2">
              <CalendarIcon className="w-4 h-4" />
              Select Date
            </label>
            <Calendar selectedDate={selectedDate} onSelectDate={setSelectedDate} />
          </div>

          {/* Time Slots */}
          {selectedDate && (
            <div>
              <label className="block text-foreground mb-3 flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Select Time
              </label>
              <div className="grid grid-cols-3 gap-3">
                {timeSlots.map(time => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`p-3 border-2 rounded-xl transition-all ${
                      selectedTime === time
                        ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/30 text-indigo-700 dark:text-indigo-400'
                        : 'border-border bg-secondary hover:bg-accent text-foreground'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Summary */}
          {selectedDate && selectedTime && (
            <div className="p-4 bg-indigo-50 dark:bg-indigo-950/30 rounded-xl border border-indigo-200 dark:border-indigo-900/50">
              <h3 className="text-indigo-900 dark:text-indigo-300 mb-3">Interview Summary</h3>
              <div className="space-y-2 text-indigo-700 dark:text-indigo-400">
                <p><strong>Position:</strong> {job.title}</p>
                <p><strong>Company:</strong> {job.company}</p>
                <p><strong>Date:</strong> {selectedDate.toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}</p>
                <p><strong>Time:</strong> {selectedTime}</p>
                <p><strong>Type:</strong> {interviewType === 'video' ? 'Video Call' : interviewType === 'phone' ? 'Phone Call' : 'In-Person'}</p>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              onClick={onClose}
              className="flex-1 py-3 border border-border rounded-xl hover:bg-accent transition-colors text-foreground"
            >
              Cancel
            </button>
            <button
              onClick={handleSchedule}
              disabled={!selectedDate || !selectedTime}
              className="flex-1 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl hover:from-indigo-600 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
            >
              Schedule Interview
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
