import React, { useState } from 'react';
import { FileText, Download, Share2, QrCode, Upload, Shield, Plus, User, Wallet } from 'lucide-react';

export default function CitizenDashboard() {
  const [activeTab, setActiveTab] = useState('documents');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow mb-8">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <h1 className="text-3xl font-bold text-gray-900">Citizen Portal</h1>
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
            My Documents
          </button>
          <button
            onClick={() => setActiveTab('verify')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'verify' 
                ? 'bg-white text-blue-600 shadow-sm' 
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            <Shield className="h-4 w-4 inline mr-2" />
            Verify Document
          </button>
          <button
            onClick={() => setActiveTab('request')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'request' 
                ? 'bg-white text-blue-600 shadow-sm' 
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            <Plus className="h-4 w-4 inline mr-2" />
            Request Document
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'profile' 
                ? 'bg-white text-blue-600 shadow-sm' 
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            <User className="h-4 w-4 inline mr-2" />
            Profile
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {activeTab === 'documents' && (
          <div>
            <h2 className="text-xl font-semibold mb-4">My Documents</h2>
            <div className="space-y-4">
              <div className="bg-white rounded-lg shadow p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-medium">Birth Certificate</h3>
                    <p className="text-sm text-gray-600">Issued by: Municipal Corporation</p>
                    <p className="text-sm text-gray-600">Date: 2024-01-15</p>
                  </div>
                  <div className="space-x-2">
                    <button className="bg-blue-600 text-white px-3 py-1 rounded text-sm">
                      <Download className="h-3 w-3 inline mr-1" />Download
                    </button>
                    <button className="bg-green-600 text-white px-3 py-1 rounded text-sm">
                      <Share2 className="h-3 w-3 inline mr-1" />Share
                    </button>
                    <button className="bg-gray-600 text-white px-3 py-1 rounded text-sm">
                      <QrCode className="h-3 w-3 inline mr-1" />QR
                    </button>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-medium">Marriage Certificate</h3>
                    <p className="text-sm text-gray-600">Issued by: Registrar Office</p>
                    <p className="text-sm text-gray-600">Date: 2024-02-20</p>
                  </div>
                  <div className="space-x-2">
                    <button className="bg-blue-600 text-white px-3 py-1 rounded text-sm">
                      <Download className="h-3 w-3 inline mr-1" />Download
                    </button>
                    <button className="bg-green-600 text-white px-3 py-1 rounded text-sm">
                      <Share2 className="h-3 w-3 inline mr-1" />Share
                    </button>
                    <button className="bg-gray-600 text-white px-3 py-1 rounded text-sm">
                      <QrCode className="h-3 w-3 inline mr-1" />QR
                    </button>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-medium">Degree Certificate</h3>
                    <p className="text-sm text-gray-600">Issued by: University of Technology</p>
                    <p className="text-sm text-gray-600">Date: 2024-01-10</p>
                  </div>
                  <div className="space-x-2">
                    <button className="bg-blue-600 text-white px-3 py-1 rounded text-sm">
                      <Download className="h-3 w-3 inline mr-1" />Download
                    </button>
                    <button className="bg-green-600 text-white px-3 py-1 rounded text-sm">
                      <Share2 className="h-3 w-3 inline mr-1" />Share
                    </button>
                    <button className="bg-gray-600 text-white px-3 py-1 rounded text-sm">
                      <QrCode className="h-3 w-3 inline mr-1" />QR
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'verify' && (
          <div>
            <h2 className="text-xl font-semibold mb-4">🔍 Verify Document</h2>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="text-center mb-6">
                <Shield className="h-16 w-16 text-blue-600 mx-auto mb-4" />
                <h3 className="text-lg font-medium">Upload or scan QR to verify authenticity</h3>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm">Upload Document</p>
                </div>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <QrCode className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm">Scan QR Code</p>
                </div>
              </div>
              <div className="text-center">
                <button className="bg-blue-600 text-white px-6 py-2 rounded-lg">Verify Document</button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'request' && (
          <div>
            <h2 className="text-xl font-semibold mb-4">📤 Request Document</h2>
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-white rounded-lg shadow p-4 text-center">
                <FileText className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <h3 className="font-medium mb-2">Birth Certificate</h3>
                <button className="bg-blue-600 text-white px-4 py-2 rounded text-sm">Request</button>
              </div>
              <div className="bg-white rounded-lg shadow p-4 text-center">
                <FileText className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <h3 className="font-medium mb-2">Marriage Certificate</h3>
                <button className="bg-green-600 text-white px-4 py-2 rounded text-sm">Request</button>
              </div>
              <div className="bg-white rounded-lg shadow p-4 text-center">
                <FileText className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                <h3 className="font-medium mb-2">Degree Certificate</h3>
                <button className="bg-purple-600 text-white px-4 py-2 rounded text-sm">Request</button>
              </div>
            </div>
            <div>
              <h3 className="font-medium mb-3">My Requests</h3>
              <div className="space-y-3">
                <div className="bg-white rounded-lg shadow p-4 flex justify-between items-center">
                  <div>
                    <p className="font-medium">Income Certificate</p>
                    <p className="text-sm text-gray-600">Requested: 2024-07-20</p>
                  </div>
                  <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-sm">Processing</span>
                </div>
                <div className="bg-white rounded-lg shadow p-4 flex justify-between items-center">
                  <div>
                    <p className="font-medium">Caste Certificate</p>
                    <p className="text-sm text-gray-600">Requested: 2024-07-15</p>
                  </div>
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">Approved</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'profile' && (
          <div>
            <h2 className="text-xl font-semibold mb-4">🔒 Profile Section</h2>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow p-4">
                <h3 className="font-medium mb-3 flex items-center">
                  <User className="h-4 w-4 mr-2" />
                  Personal Information
                </h3>
                <div className="space-y-2">
                  <div>
                    <p className="text-sm text-gray-600">Name</p>
                    <p className="font-medium">John Doe</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Aadhaar</p>
                    <p className="font-medium">****-****-1234</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">KYC Status</p>
                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">Verified</span>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow p-4">
                <h3 className="font-medium mb-3 flex items-center">
                  <Wallet className="h-4 w-4 mr-2" />
                  Blockchain Wallet
                </h3>
                <div className="space-y-2">
                  <div>
                    <p className="text-sm text-gray-600">Wallet Address</p>
                    <p className="font-mono text-sm">0x742d35Cc6634C0532925a3b8D8C...</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Private Keys</p>
                    <p className="text-sm">Securely stored</p>
                  </div>
                  <div className="pt-2">
                    <button className="bg-blue-600 text-white px-3 py-1 rounded text-sm mr-2">Backup</button>
                    <button className="border border-gray-300 px-3 py-1 rounded text-sm">Export</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}