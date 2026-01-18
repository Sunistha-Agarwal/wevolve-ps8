import React from 'react';
import { Briefcase } from 'lucide-react';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { INDUSTRIES } from '../../lib/constants';
import { StepProps } from '../../types';

export default function BasicInfoStep({ formData, onUpdate }: StepProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center space-x-2">
          <Briefcase className="w-6 h-6 text-primary" />
          <CardTitle>Basic Information</CardTitle>
        </div>
        <CardDescription>
          Enter the fundamental details about the job position
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="jobTitle">
            Job Title <span className="text-destructive">*</span>
          </Label>
          <Input
            id="jobTitle"
            placeholder="e.g., Senior Software Engineer"
            value={formData.job_title}
            onChange={(e) => onUpdate('job_title', e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="companyName">
            Company Name <span className="text-destructive">*</span>
          </Label>
          <Input
            id="companyName"
            placeholder="e.g., Tech Corp Inc."
            value={formData.company}
            onChange={(e) => onUpdate('company', e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="industry">
            Industry <span className="text-destructive">*</span>
          </Label>
          <Select
            value={formData.industry_domain}
            onValueChange={(value) => onUpdate('industry_domain', value)}
          >
            <SelectTrigger id="industry">
              <SelectValue placeholder="Select an industry" />
            </SelectTrigger>
            <SelectContent>
              {INDUSTRIES.map((industry) => (
                <SelectItem key={industry} value={industry}>
                  {industry}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  );
}