import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

async function extractTextFromFile(file: File): Promise<string> {
  const buffer = await file.arrayBuffer();
  const content = Buffer.from(buffer);

  if (file.type === 'application/pdf' || file.name.endsWith('.pdf')) {
    try {
      const pdfParse = require('pdf-parse');
      const data = await pdfParse(content);
      return data.text;
    } catch (error) {
      throw new Error('Failed to parse PDF file');
    }
  } else if (
    file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
    file.name.endsWith('.docx')
  ) {
    try {
      const mammoth = require('mammoth');
      const result = await mammoth.extractRawText({ buffer: content });
      return result.value;
    } catch (error) {
      throw new Error('Failed to parse DOCX file');
    }
  } else if (file.type === 'text/plain' || file.name.endsWith('.txt')) {
    return content.toString('utf-8');
  } else {
    throw new Error('Unsupported file type');
  }
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('resume') as File;

    if (!file) {
      return NextResponse.json(
        { error: 'No resume file provided' },
        { status: 400 }
      );
    }

    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json(
        { error: 'API key not configured. Please set ANTHROPIC_API_KEY environment variable.' },
        { status: 500 }
      );
    }

    const resumeText = await extractTextFromFile(file);

    const message = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 4096,
      messages: [
        {
          role: 'user',
          content: `You are an expert career advisor and job matching agent. Analyze the following resume and provide:

1. A brief summary of the candidate's background (2-3 sentences)
2. Key skills extracted from the resume
3. Experience level (Entry, Mid, Senior, Lead, etc.)
4. 5-8 highly relevant job matches based on their skills and experience

For each job match, provide:
- Job title
- Company name (use realistic tech companies or "Various Companies")
- Location (mix of remote and on-site)
- Match score (percentage)
- Reason why this job matches their profile
- Required skills for the job
- Estimated salary range
- Job URL (use format: https://example-jobs.com/job/[job-title-slug])

Resume:
${resumeText}

Return your response in valid JSON format with this structure:
{
  "summary": "Brief summary",
  "skills": ["skill1", "skill2", ...],
  "experience": "Experience level",
  "jobMatches": [
    {
      "title": "Job Title",
      "company": "Company Name",
      "location": "Location",
      "matchScore": 85,
      "matchReason": "Why this matches",
      "skills": ["skill1", "skill2"],
      "salary": "$X - $Y",
      "url": "https://example-jobs.com/job/job-slug"
    }
  ]
}`,
        },
      ],
    });

    const responseText = message.content[0].type === 'text' ? message.content[0].text : '';

    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('Failed to parse AI response');
    }

    const result = JSON.parse(jsonMatch[0]);

    return NextResponse.json(result);
  } catch (error) {
    console.error('Analysis error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to analyze resume' },
      { status: 500 }
    );
  }
}
