# JobBoard Components Guide

Complete guide to all reusable components and their usage.

## 📋 Table of Contents

1. [Navigation Components](#navigation-components)
2. [Job Components](#job-components)
3. [Form Components](#form-components)
4. [Utility Patterns](#utility-patterns)

---

## Navigation Components

### Navbar

The main navigation bar, responsive and theme-aware.

**Location:** `components/navbar.tsx`

**Features:**
- Logo with gradient icon
- Navigation links (responsive)
- Auth state detection
- Login/Signup buttons (when logged out)
- Logout button (when logged in)
- Mobile menu toggle

**Usage:**
```tsx
import Navbar from '@/components/navbar'

export default function Layout() {
  return (
    <>
      <Navbar />
      <main>{children}</main>
    </>
  )
}
```

**Props:** None (uses localStorage internally)

**Mobile Behavior:**
- Hamburger menu on screens < 768px
- Full navigation on desktop
- Smooth slide-in animation

---

## Job Components

### JobCard

Displays a single job listing in a card format.

**Location:** `components/job-card.tsx`

**Features:**
- Job title with hover effect
- Company name
- Location with icon
- Posted date
- Salary display (optional)
- Arrow indicator
- Link to job details page

**Usage:**
```tsx
import JobCard from '@/components/job-card'
import { Job } from '@/lib/api'

const job: Job = {
  id: '1',
  title: 'Senior React Developer',
  company: 'TechCorp',
  location: 'San Francisco, CA',
  description: 'Full description...',
  salary: '$120k - $160k',
  createdAt: new Date().toISOString()
}

export default function JobsList() {
  return (
    <div className="grid grid-cols-3 gap-6">
      <JobCard job={job} />
    </div>
  )
}
```

**Props:**
```typescript
interface JobCardProps {
  job: Job
}
```

**Styling:**
- Dark card background
- Border highlight on hover
- Color transition effects
- Text color hierarchy
- Arrow animation on hover

**Responsive:**
- Full width on mobile
- 2 columns on tablet
- 3 columns on desktop

---

## Form Components

All form components are located in `components/form-components.tsx`

### Input

Text input with label and error message support.

**Usage:**
```tsx
import { Input } from '@/components/form-components'

<Input
  label="Email Address"
  type="email"
  name="email"
  placeholder="you@example.com"
  value={email}
  onChange={handleChange}
  error={emailError}
  required
/>
```

**Props:**
```typescript
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}
```

**Features:**
- Optional label above input
- Integrated error display
- Custom styling
- Focus ring effect
- Placeholder text support
- All HTML input attributes supported

### Select

Dropdown select component with label and error support.

**Usage:**
```tsx
import { Select } from '@/components/form-components'

<Select
  label="I am a..."
  name="role"
  value={role}
  onChange={handleChange}
  options={[
    { value: 'candidate', label: 'Job Seeker' },
    { value: 'employer', label: 'Employer' },
  ]}
  error={roleError}
/>
```

**Props:**
```typescript
interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  options: { value: string; label: string }[]
  error?: string
}
```

**Features:**
- Custom option list
- Label support
- Error messages
- Default placeholder
- Full select element support

### Textarea

Multi-line text input for longer content.

**Usage:**
```tsx
import { Textarea } from '@/components/form-components'

<Textarea
  label="Job Description"
  name="description"
  placeholder="Describe the job..."
  value={description}
  onChange={handleChange}
  rows={8}
  error={descriptionError}
/>
```

**Props:**
```typescript
interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
}
```

**Features:**
- Non-resizable by default
- Custom row count
- Label support
- Error messages
- Full textarea attributes supported

### Button

Versatile button component with loading states.

**Usage:**
```tsx
import { Button } from '@/components/form-components'

<Button
  type="submit"
  variant="primary"
  isLoading={isSubmitting}
>
  Submit Form
</Button>

<Button
  type="button"
  variant="secondary"
  onClick={handleCancel}
>
  Cancel
</Button>
```

**Props:**
```typescript
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary'
  isLoading?: boolean
  children: React.ReactNode
}
```

**Features:**
- Primary and secondary variants
- Loading state with spinner
- Disabled state management
- Full-width by default
- Flexible styling with className
- All button attributes supported

**Loading State:**
- Spinner animation when `isLoading={true}`
- Button disabled during loading
- Smooth opacity transition

---

## Utility Patterns

### Form Handling Pattern

```tsx
'use client'

import { useState } from 'react'
import { Input, Button } from '@/components/form-components'

export default function MyForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError('')

    try {
      // Your API call here
      await submitForm(formData)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="bg-destructive/10 border border-destructive/20 text-destructive px-4 py-3 rounded-lg">
          {error}
        </div>
      )}
      
      <Input
        label="Name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        required
      />
      
      <Input
        label="Email"
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        required
      />

      <Button type="submit" isLoading={isSubmitting}>
        Submit
      </Button>
    </form>
  )
}
```

### Card Layout Pattern

```tsx
export default function CardLayout() {
  return (
    <div className="bg-card border border-border rounded-xl p-8">
      <h2 className="text-2xl font-bold text-foreground mb-6">Title</h2>
      
      <p className="text-muted-foreground mb-6">
        Description text goes here
      </p>
      
      <button className="btn-primary">
        Action Button
      </button>
    </div>
  )
}
```

### Grid Layout Pattern

```tsx
export default function GridLayout() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map(item => (
        <div key={item.id} className="bg-card border border-border rounded-xl p-6">
          {/* Card content */}
        </div>
      ))}
    </div>
  )
}
```

### Loading State Pattern

```tsx
if (isLoading) {
  return (
    <div className="flex items-center justify-center py-16">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-border border-t-primary rounded-full animate-spin mx-auto mb-4" />
        <p className="text-muted-foreground">Loading...</p>
      </div>
    </div>
  )
}
```

### Empty State Pattern

```tsx
if (items.length === 0) {
  return (
    <div className="text-center py-16 bg-card border border-border rounded-xl">
      <svg className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
      <h3 className="text-lg font-semibold text-foreground mb-2">
        No Items Found
      </h3>
      <p className="text-muted-foreground mb-6">
        Help text explaining what to do next
      </p>
      <button className="btn-primary">
        Take Action
      </button>
    </div>
  )
}
```

### Error State Pattern

```tsx
if (error) {
  return (
    <div className="bg-destructive/10 border border-destructive/20 text-destructive px-6 py-4 rounded-lg">
      <p className="font-semibold">Error</p>
      <p className="text-sm">{error}</p>
    </div>
  )
}
```

---

## Styling Utilities

All components use these CSS utility classes defined in `app/globals.css`:

### `.glass` - Frosted Glass Effect
```css
.glass {
  @apply bg-background/80 backdrop-blur-md border border-border;
}
```

Use for navigation bars and floating containers:
```tsx
<nav className="glass sticky top-0">
  {/* content */}
</nav>
```

### `.card-hover` - Card Hover Animation
```css
.card-hover {
  @apply transition-all duration-300 hover:shadow-lg hover:border-accent/50;
}
```

Use for interactive cards:
```tsx
<div className="card-hover bg-card border border-border rounded-xl">
  {/* content */}
</div>
```

### `.btn-primary` - Primary Button
```css
.btn-primary {
  @apply bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium 
         transition-all duration-300 hover:shadow-lg hover:opacity-90;
}
```

### `.btn-secondary` - Secondary Button
```css
.btn-secondary {
  @apply bg-secondary text-secondary-foreground px-4 py-2 rounded-lg font-medium 
         transition-all duration-300 hover:shadow-lg hover:opacity-90;
}
```

### `.input-field` - Form Input Styling
```css
.input-field {
  @apply bg-input border border-border text-foreground placeholder-muted-foreground 
         px-4 py-2 rounded-lg transition-all duration-300 
         focus:outline-none focus:ring-2 focus:ring-primary/50;
}
```

---

## Component Combinations

### Complete Form Example

```tsx
'use client'

import { useState } from 'react'
import { Input, Select, Textarea, Button } from '@/components/form-components'

export default function JobForm() {
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    location: '',
    description: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Submit logic
    setIsSubmitting(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Input
        label="Job Title"
        name="title"
        value={formData.title}
        onChange={handleChange}
        required
      />

      <Input
        label="Company"
        name="company"
        value={formData.company}
        onChange={handleChange}
        required
      />

      <Input
        label="Location"
        name="location"
        value={formData.location}
        onChange={handleChange}
        required
      />

      <Textarea
        label="Description"
        name="description"
        value={formData.description}
        onChange={handleChange}
        rows={8}
        required
      />

      <Button type="submit" isLoading={isSubmitting}>
        Post Job
      </Button>
    </form>
  )
}
```

---

## Accessibility

All components include:
- Proper semantic HTML
- ARIA attributes where needed
- Keyboard navigation support
- Focus management
- Color contrast compliance
- Screen reader friendly labels

---

## Browser Support

All components work in:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers

---

## Performance Tips

1. **Use React.memo for JobCard lists:**
   ```tsx
   const MemoizedJobCard = React.memo(JobCard)
   ```

2. **Lazy load form components:**
   ```tsx
   const Form = dynamic(() => import('@/components/form-components'))
   ```

3. **Debounce search input:**
   ```tsx
   const [searchTerm, setSearchTerm] = useState('')
   
   useEffect(() => {
     const timer = setTimeout(() => {
       // Search logic
     }, 300)
     
     return () => clearTimeout(timer)
   }, [searchTerm])
   ```

---

## Customization

### Changing Button Colors

Edit `app/globals.css`:
```css
.btn-primary {
  @apply bg-blue-600 text-white /* Change color */
}
```

### Changing Card Radius

Update `--radius` in globals.css:
```css
--radius: 1rem; /* Larger radius */
```

### Adding New Variants

Create new utility classes in `app/globals.css`:
```css
.btn-tertiary {
  @apply bg-accent text-accent-foreground px-4 py-2 rounded-lg 
         font-medium transition-all duration-300;
}
```

---

**All components are production-ready and fully typed with TypeScript!** 🚀
