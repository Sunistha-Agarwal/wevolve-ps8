import React from 'react';
import { FileText, X } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { SKILLS } from '../../lib/constants';
import { cn } from '../../lib/utils';
import { StepProps } from '../../types';

export default function SkillsStep({ formData, onUpdate }: StepProps) {
  const handleSkillToggle = (skill: string) => {
    const currentSkills = formData.skills || [];
    if (currentSkills.includes(skill)) {
      onUpdate('skills', currentSkills.filter((s) => s !== skill));
    } else {
      if (currentSkills.length < 10) {
        onUpdate('skills', [...currentSkills, skill]);
      }
    }
  };

  const selectedSkills = formData.skills || [];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center space-x-2">
          <FileText className="w-6 h-6 text-primary" />
          <CardTitle>Required Skills</CardTitle>
        </div>
        <CardDescription>
          Select 3-10 skills that are essential for this position
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Selected: <span className="font-semibold">{selectedSkills.length}</span> / 10
          </p>
          {selectedSkills.length >= 3 && (
            <Badge variant="secondary">Minimum met ✓</Badge>
          )}
        </div>

        {selectedSkills.length > 0 && (
          <div className="space-y-2">
            <Label className="text-sm font-medium">Selected Skills</Label>
            <div className="flex flex-wrap gap-2">
              {selectedSkills.map((skill) => (
                <Badge
                  key={skill}
                  variant="default"
                  className="cursor-pointer hover:bg-primary/80"
                  onClick={() => handleSkillToggle(skill)}
                >
                  {skill}
                  <X className="w-3 h-3 ml-1" />
                </Badge>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-2">
          <Label className="text-sm font-medium">Available Skills</Label>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 max-h-96 overflow-y-auto p-2 border rounded-md">
            {SKILLS.filter((skill) => !selectedSkills.includes(skill)).map((skill) => (
              <Button
                key={skill}
                variant="outline"
                size="sm"
                onClick={() => handleSkillToggle(skill)}
                disabled={selectedSkills.length >= 10}
                className={cn(
                  "justify-start",
                  selectedSkills.length >= 10 && "opacity-50"
                )}
              >
                {skill}
              </Button>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

interface LabelProps {
  children: React.ReactNode;
  className?: string;
}

function Label({ children, className }: LabelProps) {
  return <p className={cn("text-sm font-medium", className)}>{children}</p>;
}