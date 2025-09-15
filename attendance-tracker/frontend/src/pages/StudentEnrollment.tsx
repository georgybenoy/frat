import React from 'react';
import { EnrollmentForm } from '../components/students/EnrollmentForm';

export const StudentEnrollment: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-medium text-gray-900 mb-2">Student Enrollment</h1>
        <p className="text-gray-600">Add new students to the classroom management system.</p>
      </div>

      {/* Enrollment Form */}
      <EnrollmentForm />
    </div>
  );
};