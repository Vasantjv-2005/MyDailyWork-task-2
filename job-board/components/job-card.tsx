import Link from 'next/link';
import { Job } from '@/lib/api';

interface JobCardProps {
  job: Job;
}

export default function JobCard({ job }: JobCardProps) {
  return (
    <Link href={`/jobs/${job._id || job.id}`}>
      <div className="group card-hover bg-card border border-border rounded-xl p-6 cursor-pointer">
        <div className="space-y-4">
          {/* Header */}
          <div>
            <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
              {job.title}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">{job.company}</p>
          </div>

          {/* Location and Date */}
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              {job.location}
            </div>
            <span className="text-xs text-muted-foreground">
              {new Date(job.createdAt).toLocaleDateString()}
            </span>
          </div>

          {/* Salary if available */}
          {job.salary && (
            <div className="pt-2 border-t border-border">
              <p className="text-sm font-medium text-accent">{job.salary}</p>
            </div>
          )}

          {/* Arrow indicator */}
          <div className="pt-2 flex items-center gap-2 text-primary text-sm font-medium group-hover:translate-x-1 transition-transform duration-300">
            View Details
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  );
}
