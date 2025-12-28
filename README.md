# Job Matcher Agent

An AI-powered resume analyzer that finds suitable jobs based on your skills and experience.

## Live Demo

🚀 **[https://agentic-731c8313.vercel.app](https://agentic-731c8313.vercel.app)**

## Features

- **Resume Analysis**: Upload PDF, DOCX, or TXT resumes for instant AI-powered analysis
- **Skill Extraction**: Automatically identifies key skills from your resume
- **Job Matching**: Finds 5-8 highly relevant job opportunities tailored to your profile
- **Match Scoring**: Each job includes a match percentage and detailed reasoning
- **Modern UI**: Clean, responsive interface built with Next.js and Tailwind CSS

## Setup

### Prerequisites

- Node.js 18+
- Anthropic API key

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file with your Anthropic API key:
   ```
   ANTHROPIC_API_KEY=your_api_key_here
   ```

4. Run development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000)

## Usage

1. Visit the application
2. Upload your resume (PDF, DOCX, or TXT format)
3. Click "Find Matching Jobs"
4. View your personalized job recommendations

## Technology Stack

- **Framework**: Next.js 14
- **AI**: Claude 3.5 Sonnet (Anthropic)
- **Styling**: Tailwind CSS
- **Deployment**: Vercel
- **Document Processing**: pdf-parse, mammoth

## Environment Variables

Set `ANTHROPIC_API_KEY` in Vercel dashboard under Settings → Environment Variables for production deployment.

## License

MIT
