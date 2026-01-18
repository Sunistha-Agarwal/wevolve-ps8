'use client';

import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { Button } from './components/ui/button';
import { useToast } from './components/ui/use-toast';
import StepIndicator from './components/StepIndicator';
import BasicInfoStep from './components/steps/BasicInfoStep';
import SkillsStep from './components/steps/SkillsStep';
import CultureStep from './components/steps/CultureStep';
import PreviewStep from './components/steps/PreviewStep';
import { validateStep } from './lib/validation';
import { generateJobDescription, formatDescriptionForCopy } from './lib/api';
import { saveDraftToStorage, getDraftsFromStorage } from './lib/storage';
import { FormData as FormDataType, GeneratedDescription, Draft } from './types';

export default function JobDescriptionGenerator() {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [formData, setFormData] = useState<FormDataType>({
    jobTitle: '',
    companyName: '',
    industry: '',
    experienceLevel: '',
    skills: [],
    companyCulture: '',
    specialRequirements: '',
  });
  const [generatedDescription, setGeneratedDescription] = useState<GeneratedDescription | null>(null);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [savedDrafts, setSavedDrafts] = useState<Draft[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    const drafts = getDraftsFromStorage();
    setSavedDrafts(drafts);
  }, []);

  const handleUpdateFormData = (field: keyof FormDataType, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleNextStep = () => {
    const validation = validateStep(currentStep, formData);
    
    if (!validation.isValid) {
      toast({
        title: 'Validation Error',
        description: validation.error,
        variant: 'destructive',
      });
      return;
    }

    if (currentStep < 4) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleGenerate = async () => {
    const validation = validateStep(3, formData);
    
    if (!validation.isValid) {
      toast({
        title: 'Validation Error',
        description: validation.error,
        variant: 'destructive',
      });
      return;
    }

    setIsGenerating(true);

    try {
      const description = await generateJobDescription(formData);
      setGeneratedDescription(description);
      setCurrentStep(4);
      
      toast({
        title: 'Success!',
        description: 'Job description generated successfully',
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'An error occurred',
        variant: 'destructive',
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRegenerate = async () => {
    await handleGenerate();
  };

  const handleCopy = () => {
    if (generatedDescription) {
      const text = formatDescriptionForCopy(generatedDescription);
      navigator.clipboard.writeText(text);
      
      toast({
        title: 'Copied!',
        description: 'Job description copied to clipboard',
      });
    }
  };

  const handleSave = () => {
    try {
      const draft = saveDraftToStorage(formData, generatedDescription);
      setSavedDrafts((prev) => [...prev, draft]);
      
      toast({
        title: 'Draft Saved!',
        description: 'Your job description has been saved',
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to save draft',
        variant: 'destructive',
      });
    }
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <BasicInfoStep
            formData={formData}
            onUpdate={handleUpdateFormData}
          />
        );
      case 2:
        return (
          <SkillsStep
            formData={formData}
            onUpdate={handleUpdateFormData}
          />
        );
      case 3:
        return (
          <CultureStep
            formData={formData}
            onUpdate={handleUpdateFormData}
          />
        );
      case 4:
        return (
          <PreviewStep
            generatedDescription={generatedDescription}
            isGenerating={isGenerating}
            onRegenerate={handleRegenerate}
            onCopy={handleCopy}
            onSave={handleSave}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Sparkles className="w-8 h-8 text-primary" />
            <h1 className="text-4xl font-bold text-foreground">
              AI Job Description Generator
            </h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Create professional, ATS-friendly job descriptions in minutes
          </p>
        </div>

        {/* Step Indicator */}
        <StepIndicator currentStep={currentStep} />

        {/* Main Content */}
        <div className="mb-8">
          {renderCurrentStep()}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center">
          <Button
            variant="outline"
            onClick={handlePreviousStep}
            disabled={currentStep === 1}
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>

          <div className="flex space-x-2">
            {currentStep < 3 && (
              <Button onClick={handleNextStep}>
                Next
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            )}
            
            {currentStep === 3 && (
              <Button 
                onClick={handleGenerate}
                disabled={isGenerating}
              >
                {isGenerating ? (
                  <>
                    <Sparkles className="w-4 h-4 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    Generate Description
                  </>
                )}
              </Button>
            )}
          </div>
        </div>

        {/* Saved Drafts Section */}
        {savedDrafts.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold mb-4">
              Saved Drafts ({savedDrafts.length})
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {savedDrafts.slice(-6).reverse().map((draft) => (
                <div
                  key={draft.id}
                  className="p-4 border rounded-lg bg-card hover:shadow-md transition-shadow cursor-pointer"
                >
                  <h3 className="font-semibold text-lg">
                    {draft.formData.jobTitle}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {draft.formData.companyName} • {draft.formData.industry}
                  </p>
                  <p className="text-xs text-muted-foreground mt-2">
                    {new Date(draft.timestamp).toLocaleDateString()} at{' '}
                    {new Date(draft.timestamp).toLocaleTimeString()}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}