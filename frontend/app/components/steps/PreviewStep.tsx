import React from 'react';
import { Eye, Copy, Save, RefreshCw } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { PreviewStepProps } from '../../types';

export default function PreviewStep({ 
  generatedDescription, 
  isGenerating,
  onRegenerate,
  onCopy,
  onSave
}: PreviewStepProps) {
  const handleRegenerate = () => {
    const collectedData = {
      jobTitle: generatedDescription?.jobTitle,
      companyName: generatedDescription?.companyName,
      aboutRole: generatedDescription?.aboutRole,
      responsibilities: generatedDescription?.responsibilities,
      requiredSkills: generatedDescription?.requiredSkills,
      preferredSkills: generatedDescription?.preferredSkills,
      experience: generatedDescription?.experience,
      benefits: generatedDescription?.benefits,
      companyDescription: generatedDescription?.companyDescription,
    };
    console.log("Collected Data:", collectedData);
    onRegenerate();
  };

  if (!generatedDescription) {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-center space-x-2">
            <Eye className="w-6 h-6 text-primary" />
            <CardTitle>Preview</CardTitle>
          </div>
          <CardDescription>
            Generate your job description to see the preview
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12 text-muted-foreground">
            <p>Click "Generate Description" to create your job posting</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Eye className="w-6 h-6 text-primary" />
            <CardTitle>Generated Job Description</CardTitle>
          </div>
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleRegenerate}
              disabled={isGenerating}
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${isGenerating ? 'animate-spin' : ''}`} />
              Regenerate
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={onCopy}
            >
              <Copy className="w-4 h-4 mr-2" />
              Copy
            </Button>
            <Button
              variant="default"
              size="sm"
              onClick={onSave}
            >
              <Save className="w-4 h-4 mr-2" />
              Save Draft
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">{generatedDescription.jobTitle}</h1>
          <p className="text-xl text-muted-foreground">at {generatedDescription.companyName}</p>
        </div>

        <Separator />

        <Section title="About the Role">
          <p className="text-foreground whitespace-pre-line">{generatedDescription.aboutRole}</p>
        </Section>

        <Section title="Key Responsibilities">
          <ul className="space-y-2">
            {generatedDescription.responsibilities.map((resp, idx) => (
              <li key={idx} className="flex items-start">
                <span className="text-primary mr-2 mt-0.5">•</span>
                <span className="text-foreground">{resp}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Required Skills">
          <ul className="space-y-2">
            {generatedDescription.requiredSkills.map((skill, idx) => (
              <li key={idx} className="flex items-start">
                <span className="text-primary mr-2 mt-0.5">•</span>
                <span className="text-foreground">{skill}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Preferred Skills">
          <ul className="space-y-2">
            {generatedDescription.preferredSkills.map((skill, idx) => (
              <li key={idx} className="flex items-start">
                <span className="text-primary mr-2 mt-0.5">•</span>
                <span className="text-foreground">{skill}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Experience">
          <p className="text-foreground">{generatedDescription.experience}</p>
        </Section>

        <Section title="What We Offer">
          <ul className="space-y-2">
            {generatedDescription.benefits.map((benefit, idx) => (
              <li key={idx} className="flex items-start">
                <span className="text-primary mr-2 mt-0.5">•</span>
                <span className="text-foreground">{benefit}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section title={`About ${generatedDescription.companyName}`}>
          <p className="text-foreground whitespace-pre-line">{generatedDescription.companyDescription}</p>
        </Section>
      </CardContent>
    </Card>
  );
}

interface SectionProps {
  title: string;
  children: React.ReactNode;
}

function Section({ title, children }: SectionProps) {
  return (
    <div className="space-y-3">
      <h3 className="text-xl font-semibold">{title}</h3>
      {children}
    </div>
  );
}

function Separator() {
  return <div className="h-px bg-border" />;
}