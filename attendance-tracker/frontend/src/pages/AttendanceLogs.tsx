import React, { useState, useMemo } from 'react';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Input } from '../components/common/Input';
import { Table } from '../components/common/Table';
import { Download, Filter } from 'lucide-react';

interface AttendanceRecord {
  id: string;
  studentName: string;
  rollNumber: string;
  class: string;
  date: string;
  checkIn: string;
  checkOut: string;
  status: 'Present' | 'Absent' | 'Late' | 'Left Early';
}

export const AttendanceLogs: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('');
  const [sortColumn, setSortColumn] = useState<string>('');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  // Mock data - in a real app, this would come from Firebase
  const mockData: AttendanceRecord[] = [
    {
      id: '1',
      studentName: 'John Smith',
      rollNumber: '2024001',
      class: '10th Grade',
      date: '2024-01-15',
      checkIn: '08:45',
      checkOut: '15:30',
      status: 'Present'
    },
    {
      id: '2',
      studentName: 'Emma Wilson',
      rollNumber: '2024002',
      class: '10th Grade',
      date: '2024-01-15',
      checkIn: '09:15',
      checkOut: '15:30',
      status: 'Late'
    },
    {
      id: '3',
      studentName: 'Michael Brown',
      rollNumber: '2024003',
      class: '9th Grade',
      date: '2024-01-15',
      checkIn: '08:30',
      checkOut: '14:00',
      status: 'Left Early'
    },
    {
      id: '4',
      studentName: 'Sarah Davis',
      rollNumber: '2024004',
      class: '10th Grade',
      date: '2024-01-15',
      checkIn: '-',
      checkOut: '-',
      status: 'Absent'
    },
    {
      id: '5',
      studentName: 'David Johnson',
      rollNumber: '2024005',
      class: '9th Grade',
      date: '2024-01-14',
      checkIn: '08:40',
      checkOut: '15:25',
      status: 'Present'
    },
  ];

  const columns = [
    { key: 'studentName', label: 'Student Name', sortable: true },
    { key: 'rollNumber', label: 'Roll Number', sortable: true },
    { key: 'class', label: 'Class', sortable: true },
    { key: 'date', label: 'Date', sortable: true },
    { key: 'checkIn', label: 'Check In', sortable: true },
    { key: 'checkOut', label: 'Check Out', sortable: true },
    { key: 'status', label: 'Status', sortable: true },
  ];

  const filteredAndSortedData = useMemo(() => {
    let filtered = mockData;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(record =>
        record.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        record.rollNumber.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply status filter
    if (statusFilter !== 'All') {
      filtered = filtered.filter(record => record.status === statusFilter);
    }

    // Apply date filter
    if (dateFilter) {
      filtered = filtered.filter(record => record.date === dateFilter);
    }

    // Apply sorting
    if (sortColumn) {
      filtered.sort((a, b) => {
        const aValue = a[sortColumn as keyof AttendanceRecord];
        const bValue = b[sortColumn as keyof AttendanceRecord];
        
        if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return filtered;
  }, [mockData, searchTerm, statusFilter, dateFilter, sortColumn, sortDirection]);

  const handleSort = (column: string) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortColumn(column);
      setSortDirection('asc');
    }
  };

  const exportToCSV = () => {
    const headers = columns.map(col => col.label).join(',');
    const csvData = filteredAndSortedData.map(record =>
      columns.map(col => record[col.key as keyof AttendanceRecord]).join(',')
    ).join('\n');
    
    const csv = `${headers}\n${csvData}`;
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('hidden', '');
    a.setAttribute('href', url);
    a.setAttribute('download', 'attendance-logs.csv');
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const getStatusBadge = (status: string) => {
    const baseClasses = 'px-2 py-1 rounded-full text-xs font-medium';
    switch (status) {
      case 'Present':
        return `${baseClasses} bg-green-100 text-green-800`;
      case 'Absent':
        return `${baseClasses} bg-red-100 text-red-800`;
      case 'Late':
        return `${baseClasses} bg-yellow-100 text-yellow-800`;
      case 'Left Early':
        return `${baseClasses} bg-orange-100 text-orange-800`;
      default:
        return `${baseClasses} bg-gray-100 text-gray-800`;
    }
  };

  // Format data for table display
  const tableData = filteredAndSortedData.map(record => ({
    ...record,
    status: <span className={getStatusBadge(record.status)}>{record.status}</span>
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-medium text-gray-900 mb-2">Attendance Logs</h1>
          <p className="text-gray-600">View and manage student attendance records.</p>
        </div>
        <Button onClick={exportToCSV} className="flex items-center space-x-2">
          <Download className="w-4 h-4" />
          <span>Export to CSV</span>
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <div className="flex items-center space-x-2 mb-4">
          <Filter className="w-5 h-5 text-gray-500" />
          <h3 className="font-medium text-gray-900">Filters</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input
            label="Search Students"
            type="text"
            placeholder="Search by name or roll number"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Status
            </label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="All">All Status</option>
              <option value="Present">Present</option>
              <option value="Absent">Absent</option>
              <option value="Late">Late</option>
              <option value="Left Early">Left Early</option>
            </select>
          </div>
          
          <Input
            label="Date"
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
          />
        </div>
      </Card>

      {/* Results */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-medium text-gray-900">
            Attendance Records ({filteredAndSortedData.length})
          </h3>
        </div>

        <Table
          columns={columns}
          data={tableData}
          sortColumn={sortColumn}
          sortDirection={sortDirection}
          onSort={handleSort}
        />
      </Card>
    </div>
  );
};