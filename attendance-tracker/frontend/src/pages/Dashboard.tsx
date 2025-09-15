import React from 'react';
import { StatsCard } from '../components/dashboard/StatsCard';
import { Card } from '../components/common/Card';
import { Users, UserCheck, UserX, Clock } from 'lucide-react';

export const Dashboard: React.FC = () => {
  // Mock data - in a real app, this would come from Firebase
  const stats = {
    totalStudents: 234,
    present: 198,
    absent: 28,
    leftEarly: 8,
    attendanceRate: '84.6%'
  };

  const recentActivity = [
    { time: '09:15', student: 'John Smith', action: 'Checked In', status: 'present' },
    { time: '09:12', student: 'Emma Wilson', action: 'Checked In', status: 'present' },
    { time: '09:08', student: 'Michael Brown', action: 'Left Early', status: 'left' },
    { time: '09:05', student: 'Sarah Davis', action: 'Checked In', status: 'present' },
    { time: '09:02', student: 'David Johnson', action: 'Marked Absent', status: 'absent' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'present':
        return 'text-green-600';
      case 'absent':
        return 'text-red-600';
      case 'left':
        return 'text-yellow-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-medium text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's what's happening today.</p>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Students"
          value={stats.totalStudents}
          bgColor="blue"
          icon={<Users className="w-8 h-8" />}
        />
        <StatsCard
          title="Present"
          value={stats.present}
          bgColor="green"
          icon={<UserCheck className="w-8 h-8" />}
        />
        <StatsCard
          title="Absent"
          value={stats.absent}
          bgColor="red"
          icon={<UserX className="w-8 h-8" />}
        />
        <StatsCard
          title="Left Early"
          value={stats.leftEarly}
          bgColor="yellow"
          icon={<Clock className="w-8 h-8" />}
        />
      </div>

      {/* Secondary Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Attendance Rate Card */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900">Attendance Rate</h3>
            <span className="text-sm text-gray-500">Today</span>
          </div>
          <div className="text-center">
            <div className="text-4xl font-medium text-green-600 mb-2">
              {stats.attendanceRate}
            </div>
            <p className="text-sm text-gray-600">
              {stats.present} out of {stats.totalStudents} students present
            </p>
            <div className="mt-4 bg-gray-200 rounded-full h-2">
              <div 
                className="bg-green-500 h-2 rounded-full"
                style={{ width: stats.attendanceRate }}
              ></div>
            </div>
          </div>
        </Card>

        {/* Recent Activity Card */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900">Recent Activity</h3>
            <span className="text-sm text-gray-500">Last 30 minutes</span>
          </div>
          <div className="space-y-3">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    {activity.student}
                  </p>
                  <p className={`text-xs ${getStatusColor(activity.status)}`}>
                    {activity.action}
                  </p>
                </div>
                <span className="text-xs text-gray-500">{activity.time}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};