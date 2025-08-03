import React, { useState } from 'react';
import { FileText, Users, BarChart3, Download, Eye, Edit, Trash2 } from 'lucide-react';

export default function OrganizationDashboard() {
  const [activeTab, setActiveTab] = useState('documents');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow mb-8">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <h1 className="text-3xl font-bold text-gray-900">Government/Private Org Dashboard</h1>
        </div>
      </div>

      {/* Navigation */}
      <div className="max-w-7xl mx-auto px-6 mb-8">
        <div className="flex space-x-1 bg-gray-200 p-1 rounded-lg w-fit">
          <button
            onClick={() => setActiveTab('documents')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'documents' 
                ? 'bg-white text-blue-600 shadow-sm' 
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            <FileText className="h-4 w-4 inline mr-2" />
            Issued Documents
          </button>
          <button
            onClick={() => setActiveTab('requests')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'requests' 
                ? 'bg-white text-blue-600 shadow-sm' 
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            <Users className="h-4 w-4 inline mr-2" />
            Manage Requests
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'analytics' 
                ? 'bg-white text-blue-600 shadow-sm' 
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            <BarChart3 className="h-4 w-4 inline mr-2" />
            Analytics
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {activeTab === 'documents' && (
          <div>
            <h2 className="text-xl font-semibold mb-4">📜 Issued Document List</h2>
            <div className="bg-white rounded-lg shadow">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Document ID</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Type</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Citizen</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Status</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t">
                    <td className="px-4 py-3 text-sm">DOC001</td>
                    <td className="px-4 py-3 text-sm">Birth Certificate</td>
                    <td className="px-4 py-3 text-sm">John Doe</td>
                    <td className="px-4 py-3"><span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">Active</span></td>
                    <td className="px-4 py-3 space-x-2">
                      <button className="text-blue-600"><Eye className="h-4 w-4" /></button>
                      <button className="text-green-600"><Edit className="h-4 w-4" /></button>
                      <button className="text-red-600"><Trash2 className="h-4 w-4" /></button>
                    </td>
                  </tr>
                  <tr className="border-t">
                    <td className="px-4 py-3 text-sm">DOC002</td>
                    <td className="px-4 py-3 text-sm">Marriage Certificate</td>
                    <td className="px-4 py-3 text-sm">Jane Smith</td>
                    <td className="px-4 py-3"><span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">Active</span></td>
                    <td className="px-4 py-3 space-x-2">
                      <button className="text-blue-600"><Eye className="h-4 w-4" /></button>
                      <button className="text-green-600"><Edit className="h-4 w-4" /></button>
                      <button className="text-red-600"><Trash2 className="h-4 w-4" /></button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'requests' && (
          <div>
            <h2 className="text-xl font-semibold mb-4">👥 Manage Requests</h2>
            <div className="space-y-4">
              <div className="bg-white rounded-lg shadow p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-medium">Birth Certificate Request</h3>
                    <p className="text-sm text-gray-600">From: Alice Brown</p>
                    <p className="text-sm text-gray-600">Date: 2024-08-01</p>
                  </div>
                  <div className="space-x-2">
                    <button className="bg-green-600 text-white px-3 py-1 rounded text-sm">Approve</button>
                    <button className="bg-red-600 text-white px-3 py-1 rounded text-sm">Reject</button>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-medium">Degree Certificate Request</h3>
                    <p className="text-sm text-gray-600">From: Bob Wilson</p>
                    <p className="text-sm text-gray-600">Date: 2024-07-28</p>
                  </div>
                  <div className="space-x-2">
                    <button className="bg-green-600 text-white px-3 py-1 rounded text-sm">Approve</button>
                    <button className="bg-red-600 text-white px-3 py-1 rounded text-sm">Reject</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div>
            <h2 className="text-xl font-semibold mb-4">📊 Analytics Dashboard</h2>
            <div className="grid grid-cols-4 gap-4 mb-6">
              <div className="bg-white rounded-lg shadow p-4 text-center">
                <div className="text-2xl font-bold text-blue-600">1,247</div>
                <div className="text-sm text-gray-600">Total Issued</div>
              </div>
              <div className="bg-white rounded-lg shadow p-4 text-center">
                <div className="text-2xl font-bold text-green-600">3,891</div>
                <div className="text-sm text-gray-600">Verifications</div>
              </div>
              <div className="bg-white rounded-lg shadow p-4 text-center">
                <div className="text-2xl font-bold text-yellow-600">23</div>
                <div className="text-sm text-gray-600">Pending</div>
              </div>
              <div className="bg-white rounded-lg shadow p-4 text-center">
                <div className="text-2xl font-bold text-red-600">8</div>
                <div className="text-sm text-gray-600">Revoked</div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow p-4">
              <h3 className="font-medium mb-3">Documents by Type</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">Birth Certificates</span>
                  <span className="text-sm font-medium">650</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Marriage Certificates</span>
                  <span className="text-sm font-medium">350</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Degree Certificates</span>
                  <span className="text-sm font-medium">247</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}