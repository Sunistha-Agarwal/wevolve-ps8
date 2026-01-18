import React from 'react';
import { Building2 } from 'lucide-react';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { EXPERIENCE_LEVELS, COMPANY_CULTURES } from '../../lib/constants';
import { StepProps } from '../../types';

export default function CultureStep({ formData, onUpdate }: StepProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center space-x-2">
          <Building2 className="w-6 h-6 text-primary" />
          <CardTitle>Culture & Experience</CardTitle>
        </div>
        <CardDescription>
          Define the experience requirements and company culture
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="experienceLevel">
            Experience Level <span className="text-destructive">*</span>
          </Label>
          <Select
            value={formData.experienceLevel}
            onValueChange={(value) => onUpdate('experienceLevel', value)}
          >
            <SelectTrigger id="experienceLevel">
              <SelectValue placeholder="Select experience level" />
            </SelectTrigger>
            <SelectContent>
              {EXPERIENCE_LEVELS.map((level) => (
                <SelectItem key={level} value={level}>
                  {level} Level
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className="text-xs text-muted-foreground">
            This will help tailor the responsibilities and requirements
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="companyCulture">
            Company Culture <span className="text-destructive">*</span>
          </Label>
          <Select
            value={formData.companyCulture}
            onValueChange={(value) => onUpdate('companyCulture', value)}
          >
            <SelectTrigger id="companyCulture">
              <SelectValue placeholder="Select company culture" />
            </SelectTrigger>
            <SelectContent>
              {COMPANY_CULTURES.map((culture) => (
                <SelectItem key={culture} value={culture}>
                  {culture}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className="text-xs text-muted-foreground">
            This influences the benefits and work environment description
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="specialRequirements">
            Special Requirements (Optional)
          </Label>
          <Textarea
            id="specialRequirements"
            placeholder="e.g., Security clearance required, willingness to travel, specific certifications..."
            value={formData.specialRequirements}
            onChange={(e) => onUpdate('specialRequirements', e.target.value)}
            rows={5}
            className="resize-none"
          />
          <p className="text-xs text-muted-foreground">
            Add any specific requirements, certifications, or additional information
          </p>
        </div>
      </CardContent>
    </Card>
  );
}