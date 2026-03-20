'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { getJobById, applyJob, Job } from '@/lib/api';
import { Button } from '@/components/form-components';

export default function JobDetailPage() {
  const params = useParams();
  const router = useRouter();
  const jobId = params.id as string;

  const [job, setJob] = useState<Job | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [isApplying, setIsApplying] = useState(false);
  const [hasApplied, setHasApplied] = useState(false);

  useEffect(() => {
    async function fetchJob() {
      try {
        setIsLoading(true);
        const fetchedJob = await getJobById(jobId);
        setJob(fetchedJob);
        setError('');
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load job details');
      } finally {
        setIsLoading(false);
      }
    }

    fetchJob();
  }, [jobId]);

  const handleApply = async () => {
    const token = localStorage.getItem('token');

    if (!token) {
      router.push('/login');
      return;
    }

    try {
      setIsApplying(true);
      console.log('Applying to job:', jobId);
      console.log('Token:', token ? 'exists' : 'missing');
      
      const apiUrl = `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/jobs/${jobId}/apply`;
      console.log('API URL:', apiUrl);
      
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      });

      console.log('Response status:', response.status);
      console.log('Response ok:', response.ok);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('Error response:', errorData);
        throw new Error(errorData.message || `Failed to apply for job (Status: ${response.status})`);
      }

      const successData = await response.json();
      console.log('Success response:', successData);
      setHasApplied(true);
    } catch (err) {
      console.error('Apply error:', err);
      alert(err instanceof Error ? err.message : 'Failed to apply for job');
    } finally {
      setIsApplying(false);
    }
  };

  if (isLoading) {
    return (
      <main className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-border border-t-primary rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading job details...</p>
          </div>
        </div>
      </main>
    );
  }

  if (error || !job) {
    return (
      <main className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-foreground mb-4">Job Not Found</h1>
            <p className="text-muted-foreground mb-6">{error || 'The job you are looking for does not exist.'}</p>
            <Link href="/" className="btn-primary inline-block">
              Back to Jobs
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-primary hover:text-accent transition-colors duration-300 mb-8"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Jobs
        </Link>

        {/* Job Header */}
        <div className="bg-card border border-border rounded-xl p-8 mb-8">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-2">{job.title}</h1>
              <p className="text-xl text-primary font-semibold">{job.company}</p>
            </div>
          </div>

          {/* Job Meta */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-6 border-t border-b border-border">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Location</p>
              <p className="flex items-center gap-2 text-foreground font-semibold">
                <svg className="w-5 h-5 text-accent" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                {job.location}
              </p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground mb-1">Posted</p>
              <p className="text-foreground font-semibold">
                {new Date(job.createdAt).toLocaleDateString()}
              </p>
            </div>

            {job.salary && (
              <div>
                <p className="text-sm text-muted-foreground mb-1">Salary</p>
                <p className="text-foreground font-semibold">{job.salary}</p>
              </div>
            )}
          </div>

          {/* Apply Button */}
          <div className="mt-6">
            <Button
              onClick={handleApply}
              isLoading={isApplying}
              disabled={hasApplied}
              className="max-w-xs"
            >
              {hasApplied ? '✓ Applied Successfully' : 'Apply Now'}
            </Button>
            {hasApplied && (
              <p className="text-sm text-accent mt-3">Your application has been submitted!</p>
            )}
          </div>
        </div>

        {/* Job Description */}
        <div className="bg-card border border-border rounded-xl p-8">
          <h2 className="text-2xl font-bold text-foreground mb-6">About This Role</h2>
          <div className="prose prose-invert max-w-none">
            <p className="text-foreground whitespace-pre-wrap leading-relaxed">
              {job.description}
            </p>
          </div>

          {/* Call to Action */}
          <div className="mt-8 pt-6 border-t border-border">
            <h3 className="text-lg font-semibold text-foreground mb-4">Ready to Apply?</h3>
            <p className="text-muted-foreground mb-4">
              Take the next step in your career and apply for this exciting opportunity.
            </p>
            <Button
              onClick={handleApply}
              isLoading={isApplying}
              disabled={hasApplied}
              className="max-w-xs"
            >
              {hasApplied ? '✓ Applied Successfully' : 'Apply Now'}
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
