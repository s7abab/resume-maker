# ATS-Friendly Resume Maker

A comprehensive Next.js application for creating ATS (Applicant Tracking System) friendly resumes with multiple templates, real-time editing, ATS scoring, and export capabilities.

## Features

- **Multiple ATS-Friendly Templates**: Choose from Classic, Modern, and Minimal templates
- **Real-Time Preview**: See your resume update as you type
- **ATS Compatibility Scoring**: Get real-time feedback on your resume's ATS compatibility
- **Keyword Analyzer**: Compare your resume against job descriptions to improve keyword matching
- **PDF & DOCX Export**: Export your resume in ATS-friendly formats
- **Resume Import**: Import existing resumes from PDF or DOCX files
- **Auto-Save**: Your work is automatically saved to localStorage
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Technology Stack

- **Framework**: Next.js 14+ (App Router) with TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **PDF Export**: jsPDF with html2canvas
- **DOCX Export**: docx library
- **DOCX Import**: mammoth
- **Icons**: Lucide React
- **Notifications**: react-hot-toast

## Project Structure

```
resume-maker/
├── app/                 # Next.js app directory
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Main page
├── components/
│   ├── editor/         # Editor components
│   ├── templates/      # Resume templates
│   ├── features/       # Feature components (ATS score, keyword analyzer, etc.)
│   └── ui/             # Reusable UI components
├── lib/
│   ├── store/          # Zustand store
│   ├── utils/          # Utility functions
│   └── types/          # TypeScript types
└── public/             # Static assets
```

## Usage

1. **Create a New Resume**: The app automatically creates a new resume when you first load it
2. **Fill in Your Information**: Use the editor on the left to fill in your personal information, work experience, education, skills, etc.
3. **Choose a Template**: Select from Classic, Modern, or Minimal templates
4. **Check ATS Score**: View your ATS compatibility score and follow suggestions to improve it
5. **Analyze Keywords**: Paste a job description to see how well your resume matches
6. **Export**: Download your resume as PDF or DOCX

## ATS Best Practices

This resume maker follows ATS best practices:

- Standard fonts (Arial, Times New Roman, Calibri)
- No tables or complex layouts
- Proper heading hierarchy
- Standard section names
- No graphics or images
- Proper spacing and margins
- Contact info at top
- Consistent date formats

## License

MIT

