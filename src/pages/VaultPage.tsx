import { LogOut, ArrowLeft, Search, Filter, FileText, Download, Trash2, Eye, Lock, Clock } from 'lucide-react';
import { useState } from 'react';
import { PageType } from '../App';

interface User {
  id: string;
  email: string;
  did: string;
  name: string;
}

interface VaultPageProps {
  user: User;
  onNavigate: (page: PageType) => void;
  onLogout: () => void;
}

export default function VaultPage({ user, onNavigate, onLogout }: VaultPageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  const allCredentials = [
    {
      id: 1,
      name: 'Government ID',
      type: 'Identity',
      status: 'verified',
      date: '2024-01-15',
      issuer: 'Government Authority',
      expiryDate: '2027-01-15',
      size: '2.4 MB'
    },
    {
      id: 2,
      name: 'University Degree',
      type: 'Education',
      status: 'verified',
      date: '2024-01-10',
      issuer: 'Stanford University',
      expiryDate: 'No expiry',
      size: '1.8 MB'
    },
    {
      id: 3,
      name: 'Professional License',
      type: 'License',
      status: 'pending',
      date: '2024-01-20',
      issuer: 'Professional Board',
      expiryDate: '2026-06-30',
      size: '3.1 MB'
    },
    {
      id: 4,
      name: 'Medical Certificate',
      type: 'Health',
      status: 'verified',
      date: '2024-01-05',
      issuer: 'Medical Authority',
      expiryDate: '2025-12-31',
      size: '0.9 MB'
    },
    {
      id: 5,
      name: 'Driving License',
      type: 'License',
      status: 'verified',
      date: '2024-01-12',
      issuer: 'Transport Ministry',
      expiryDate: '2028-03-15',
      size: '1.2 MB'
    },
    {
      id: 6,
      name: 'Work Permit',
      type: 'Employment',
      status: 'verified',
      date: '2024-01-18',
      issuer: 'Immigration Office',
      expiryDate: '2025-06-30',
      size: '2.1 MB'
    },
  ];

  const filteredCredentials = allCredentials.filter(cred => {
    const matchesSearch = cred.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cred.issuer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'all' || cred.type === filterType;
    return matchesSearch && matchesFilter;
  });

  const types = ['all', ...new Set(allCredentials.map(c => c.type))];

  const getStatusColor = (status: string) => {
    return status === 'verified'
      ? 'bg-green-500/20 text-green-400'
      : 'bg-yellow-500/20 text-yellow-400';
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      <nav className="sticky top-0 z-40 glass-effect border-b border-slate-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <button
              onClick={() => onNavigate('dashboard')}
              className="p-2 hover:bg-slate-700/50 rounded-lg transition"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-xl font-bold">My Vault</h1>
              <p className="text-xs text-gray-400">{filteredCredentials.length} credentials • {user.name}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-red-500/20 hover:text-red-400 transition"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8 space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-gray-500" />
              <input
                type="text"
                placeholder="Search credentials..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-700/50 border border-slate-600 rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
              />
            </div>

            <div className="flex gap-2 flex-wrap">
              {types.map(type => (
                <button
                  key={type}
                  onClick={() => setFilterType(type)}
                  className={`px-4 py-2 rounded-lg font-medium transition ${
                    filterType === type
                      ? 'bg-blue-500 text-white'
                      : 'bg-slate-700/50 text-gray-300 hover:bg-slate-700'
                  }`}
                >
                  <Filter className="w-4 h-4 inline mr-2" />
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {filteredCredentials.length === 0 ? (
          <div className="glass-effect rounded-xl p-12 text-center">
            <FileText className="w-16 h-16 text-gray-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No credentials found</h3>
            <p className="text-gray-400 mb-6">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {filteredCredentials.map(credential => (
              <div
                key={credential.id}
                className="glass-effect rounded-xl p-6 border border-slate-700/50 hover:border-blue-500/50 transition card-hover"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="p-2 bg-blue-500/20 rounded-lg">
                        <FileText className="w-6 h-6 text-blue-400" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold">{credential.name}</h3>
                        <p className="text-sm text-gray-400">{credential.issuer}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Type</p>
                        <p className="font-medium text-sm">{credential.type}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Issued</p>
                        <p className="font-medium text-sm">{credential.date}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Expires</p>
                        <p className="font-medium text-sm">{credential.expiryDate}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Size</p>
                        <p className="font-medium text-sm">{credential.size}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(credential.status)}`}>
                      {credential.status === 'verified' ? '✓ Verified' : 'Pending'}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mt-6 pt-6 border-t border-slate-700/50">
                  <button className="flex items-center gap-2 px-4 py-2 bg-blue-500/20 text-blue-400 rounded-lg hover:bg-blue-500/30 transition font-medium text-sm">
                    <Eye className="w-4 h-4" />
                    View
                  </button>
                  {/* Share action removed */}
                  <button className="flex items-center gap-2 px-4 py-2 bg-slate-700/50 text-gray-300 rounded-lg hover:bg-slate-700 transition font-medium text-sm">
                    <Download className="w-4 h-4" />
                    Download
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition font-medium text-sm">
                    <Trash2 className="w-4 h-4" />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-12 glass-effect rounded-xl p-8">
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <Lock className="w-10 h-10 text-blue-400 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Encrypted Storage</h3>
              <p className="text-gray-400 text-sm">All credentials are encrypted with military-grade encryption</p>
            </div>
            <div>
              <Clock className="w-10 h-10 text-cyan-400 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Auto-Synced</h3>
              <p className="text-gray-400 text-sm">Your credentials are automatically backed up to blockchain</p>
            </div>
            <div>
              <Lock className="w-10 h-10 text-blue-400 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Encrypted Storage</h3>
              <p className="text-gray-400 text-sm">All credentials are securely stored and verifiable</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
