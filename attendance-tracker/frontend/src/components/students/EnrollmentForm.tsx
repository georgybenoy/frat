import React, { useState } from 'react';
import { Input } from '../common/Input';
import { Button } from '../common/Button';
import { Card } from '../common/Card';
import { PhotoUpload } from './PhotoUpload';

interface StudentData {
  name: string;
  roll: string;
  class: string;
  photo: File | null;
}

export const EnrollmentForm: React.FC = () => {
  const [studentData, setStudentData] = useState<StudentData>({
    name: '',
    roll: '',
    class: '',
    photo: null
  });

  const [errors, setErrors] = useState<Partial<StudentData>>({});

  const handleInputChange = (field: keyof StudentData) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setStudentData(prev => ({
      ...prev,
      [field]: e.target.value
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: undefined
      }));
    }
  };

  const handlePhotoChange = (file: File | null) => {
    setStudentData(prev => ({
      ...prev,
      photo: file
    }));
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<StudentData> = {};
    
    if (!studentData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!studentData.roll.trim()) {
      newErrors.roll = 'Roll number is required';
    }
    
    if (!studentData.class.trim()) {
      newErrors.class = 'Class is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      // Here you would typically save to Firebase
      console.log('Student data:', studentData);
      alert('Student enrolled successfully!');
      
      // Reset form
      setStudentData({
        name: '',
        roll: '',
        class: '',
        photo: null
      });
    }
  };

  return (
    <Card className="max-w-2xl">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <h2 className="text-xl font-medium text-gray-900 mb-6">Enroll New Student</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="Full Name"
            type="text"
            value={studentData.name}
            onChange={handleInputChange('name')}
            error={errors.name}
            placeholder="Enter student's full name"
          />

          <Input
            label="Roll Number"
            type="text"
            value={studentData.roll}
            onChange={handleInputChange('roll')}
            error={errors.roll}
            placeholder="Enter roll number"
          />

          <Input
            label="Class"
            type="text"
            value={studentData.class}
            onChange={handleInputChange('class')}
            error={errors.class}
            placeholder="Enter class (e.g., 10th Grade)"
          />
        </div>

        <PhotoUpload
          onPhotoChange={handlePhotoChange}
          currentPhoto={studentData.photo}
        />

        <div className="flex justify-end space-x-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => setStudentData({
              name: '',
              roll: '',
              class: '',
              photo: null
            })}
          >
            Clear Form
          </Button>
          <Button type="submit">
            Enroll Student
          </Button>
        </div>
      </form>
    </Card>
  );
};