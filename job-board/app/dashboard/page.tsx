'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getJobs, createJob, Job, User } from '@/lib/api';
import { Input, Textarea, Button } from '@/components/form-components';
import JobCard from '@/components/job-card';

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    description: '',
    location: '',
    salary: '',
  });

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    if (!token || !userData) {
      router.push('/login');
      return;
    }

    try {
      const parsedUser: User = JSON.parse(userData);
      setUser(parsedUser);

      // Fetch jobs
      async function fetchJobs() {
        try {
          setIsLoading(true);
          const allJobs = await getJobs();
          // Filter jobs by current user if employer
          if (parsedUser.role === 'employer') {
            // In a real app, we'd filter on the backend
            setJobs(allJobs);
          } else {
            setJobs([]);
          }
          setError('');
        } catch (err) {
          setError(err instanceof Error ? err.message : 'Failed to load jobs');
        } finally {
          setIsLoading(false);
        }
      }

      fetchJobs();
    } catch (parseError) {
      console.error('Failed to parse user data:', parseError);
      router.push('/login');
    }
  }, [router]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!user) return;

    setIsSubmitting(true);
    setError('');

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        router.push('/login');
        return;
      }

      const newJob = await createJob(
        {
          title: formData.title,
          company: formData.company,
          description: formData.description,
          location: formData.location,
          salary: formData.salary || undefined,
        },
        token
      );

      setJobs((prev) => [newJob, ...prev]);
      setFormData({
        title: '',
        company: '',
        description: '',
        location: '',
        salary: '',
      });
      setShowForm(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create job');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!user) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-border border-t-primary rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Welcome, {user.name}
          </h1>
          <p className="text-muted-foreground">
            {user.role === 'employer'
              ? 'Manage your job postings and find great candidates'
              : 'Track your applications and job searches'}
          </p>
        </div>

        {error && (
          <div className="bg-destructive/10 border border-destructive/20 text-destructive px-6 py-4 rounded-lg mb-8">
            {error}
          </div>
        )}

        {user.role === 'employer' ? (
          <>
            {/* Create Job Form */}
            <div className="mb-12">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-foreground">Post a New Job</h2>
                <button
                  onClick={() => setShowForm(!showForm)}
                  className="px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-opacity duration-300 font-medium"
                >
                  {showForm ? 'Cancel' : '+ New Job'}
                </button>
              </div>

              {showForm && (
                <div className="bg-card border border-border rounded-xl p-8">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Input
                        label="Job Title"
                        type="text"
                        name="title"
                        placeholder="e.g., Senior React Developer"
                        value={formData.title}
                        onChange={handleInputChange}
                        required
                      />

                      <Input
                        label="Company"
                        type="text"
                        name="company"
                        placeholder="Your company name"
                        value={formData.company}
                        onChange={handleInputChange}
                        required
                      />

                      <Input
                        label="Location"
                        type="text"
                        name="location"
                        placeholder="e.g., San Francisco, CA"
                        value={formData.location}
                        onChange={handleInputChange}
                        required
                      />

                      <Input
                        label="Salary (Optional)"
                        type="text"
                        name="salary"
                        placeholder="e.g., $100k - $150k"
                        value={formData.salary}
                        onChange={handleInputChange}
                      />
                    </div>

                    <Textarea
                      label="Job Description"
                      name="description"
                      placeholder="Describe the role, responsibilities, and requirements..."
                      value={formData.description}
                      onChange={handleInputChange}
                      rows={8}
                      required
                    />

                    <div className="flex gap-4">
                      <Button
                        type="submit"
                        isLoading={isSubmitting}
                        className="max-w-xs"
                      >
                        Post Job
                      </Button>
                      <button
                        type="button"
                        onClick={() => setShowForm(false)}
                        className="px-6 py-2 rounded-lg border border-border text-foreground hover:bg-muted/50 transition-colors duration-300 font-medium"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>

            {/* Jobs List */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-6">Your Job Postings</h2>

              {isLoading ? (
                <div className="flex items-center justify-center py-16">
                  <div className="text-center">
                    <div className="w-12 h-12 border-4 border-border border-t-primary rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-muted-foreground">Loading jobs...</p>
                  </div>
                </div>
              ) : jobs.length === 0 ? (
                <div className="text-center py-16 bg-card border border-border rounded-xl">
                  <svg
                    className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  <h3 className="text-lg font-semibold text-foreground mb-2">No Jobs Yet</h3>
                  <p className="text-muted-foreground">Start by posting your first job</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {jobs.map((job) => (
                    <JobCard key={job._id?.toString() || job.id} job={job} />
                  ))}
                </div>
              )}
            </div>
          </>
        ) : (
          <>
            {/* Candidate Dashboard */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-6">Your Applications</h2>

              <div className="text-center py-16 bg-card border border-border rounded-xl">
                <svg
                  className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                <h3 className="text-lg font-semibold text-foreground mb-2">No Applications Yet</h3>
                <p className="text-muted-foreground mb-6">Start applying to jobs to see them here</p>
                <a href="/" className="btn-primary inline-block max-w-xs">
                  Browse Jobs
                </a>
              </div>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
