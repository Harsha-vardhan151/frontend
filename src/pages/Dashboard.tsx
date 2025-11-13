import { Shield, LogOut, Plus, FileText, User, AlertCircle, TrendingUp } from 'lucide-react';
import { PageType } from '../App';

interface User {
  id: string;
  email: string;
  did: string;
  name: string;
}

interface DashboardProps {
  user: User;
  onNavigate: (page: PageType) => void;
  onLogout: () => void;
}

export default function Dashboard({ user, onNavigate, onLogout }: DashboardProps) {
  const credentials = [
    { id: 1, name: 'Government ID', type: 'Identity', status: 'verified', date: '2024-01-15' },
    { id: 2, name: 'University Degree', type: 'Education', status: 'verified', date: '2024-01-10' },
    { id: 3, name: 'Professional License', type: 'License', status: 'pending', date: '2024-01-20' },
  ];

  const recentActivity = [
    { id: 1, action: 'Verified Credential', description: 'Government ID verified', time: '2 hours ago' },
    { id: 2, action: 'Shared Credential', description: 'University Degree shared with employer', time: '1 day ago' },
    { id: 3, action: 'Added Credential', description: 'Professional License uploaded', time: '3 days ago' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      <nav className="sticky top-0 z-40 glass-effect border-b border-slate-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Shield className="w-8 h-8 text-blue-400" />
            <span className="text-xl font-bold gradient-text">IdentityVault</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => onNavigate('did-profile')}
              className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-slate-700/50 transition"
            >
              <User className="w-5 h-5" />
              <span className="hidden sm:inline text-sm">{user.name}</span>
            </button>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-red-500/20 hover:text-red-400 transition"
            >
              <LogOut className="w-5 h-5" />
              <span className="hidden sm:inline text-sm">Logout</span>
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-4 mb-12">
          <div className="glass-effect rounded-xl p-6 card-hover">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-400">Total Credentials</h3>
              <FileText className="w-5 h-5 text-blue-400" />
            </div>
            <p className="text-3xl font-bold">3</p>
            <p className="text-xs text-gray-500 mt-2">2 verified, 1 pending</p>
          </div>

          <div className="glass-effect rounded-xl p-6 card-hover">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-400">Activity This Month</h3>
              <TrendingUp className="w-5 h-5 text-green-400" />
            </div>
            <p className="text-3xl font-bold">8</p>
            <p className="text-xs text-gray-500 mt-2">Recent activity and verifications</p>
          </div>

          <div className="glass-effect rounded-xl p-6 card-hover">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-400">Trust Score</h3>
              <TrendingUp className="w-5 h-5 text-green-400" />
            </div>
            <p className="text-3xl font-bold">92%</p>
            <p className="text-xs text-gray-500 mt-2">Based on verification history</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="glass-effect rounded-xl p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Your Credentials</h2>
                <button
                  onClick={() => onNavigate('add-credential')}
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all"
                >
                  <Plus className="w-5 h-5" />
                  Add New
                </button>
              </div>

              <div className="space-y-3">
                {credentials.map(credential => (
                  <div
                    key={credential.id}
                    className="p-4 bg-slate-700/50 rounded-lg border border-slate-600/50 hover:border-blue-500/50 transition cursor-pointer group"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold group-hover:text-blue-400 transition">{credential.name}</h3>
                        <p className="text-sm text-gray-400">{credential.type} • {credential.date}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            credential.status === 'verified'
                              ? 'bg-green-500/20 text-green-400'
                              : 'bg-yellow-500/20 text-yellow-400'
                          }`}
                        >
                          {credential.status === 'verified' ? 'Verified' : 'Pending'}
                        </span>
                        {/* Share action removed */}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => onNavigate('vault')}
                className="w-full mt-6 py-3 border border-blue-500/50 rounded-lg font-semibold hover:bg-blue-500/10 transition"
              >
                View All Credentials
              </button>
            </div>

            <div className="glass-effect rounded-xl p-6">
              <h2 className="text-2xl font-bold mb-6">Recent Activity</h2>
              <div className="space-y-4">
                {recentActivity.map(activity => (
                  <div key={activity.id} className="flex gap-4 pb-4 border-b border-slate-700/50 last:border-0">
                    <div className="w-2 h-2 rounded-full bg-blue-400 mt-2 flex-shrink-0"></div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold">{activity.action}</p>
                      <p className="text-sm text-gray-400">{activity.description}</p>
                      <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="glass-effect rounded-xl p-6">
              <h2 className="text-xl font-bold mb-6">Quick Actions</h2>
              <div className="space-y-3">
                <button
                  onClick={() => onNavigate('add-credential')}
                  className="w-full py-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all flex items-center justify-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  Add Credential
                </button>
                {/* Share Credential action removed */}
                <button
                  onClick={() => onNavigate('vault')}
                  className="w-full py-3 border border-blue-500/50 rounded-lg font-semibold hover:bg-blue-500/10 transition flex items-center justify-center gap-2"
                >
                  <FileText className="w-5 h-5" />
                  View Vault
                </button>
                <button
                  onClick={() => onNavigate('did-profile')}
                  className="w-full py-3 border border-slate-600/50 rounded-lg font-semibold hover:bg-slate-700/50 transition flex items-center justify-center gap-2"
                >
                  <User className="w-5 h-5" />
                  Edit Profile
                </button>
              </div>
            </div>

            <div className="glass-effect rounded-xl p-6 border-l-4 border-yellow-400">
              <div className="flex gap-3">
                <AlertCircle className="w-6 h-6 text-yellow-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold mb-2">Pending Verification</h3>
                  <p className="text-sm text-gray-400 mb-3">You have 1 credential awaiting verification</p>
                  <button
                    onClick={() => onNavigate('vault')}
                    className="text-sm text-yellow-400 hover:text-yellow-300 font-semibold transition"
                  >
                    Review Now
                  </button>
                </div>
              </div>
            </div>

            <div className="glass-effect rounded-xl p-6">
              <h3 className="font-semibold mb-4">Your DID</h3>
              <div className="bg-slate-700/50 rounded-lg p-4 break-all font-mono text-xs text-gray-400">
                {user.did}
              </div>
              <button className="w-full mt-3 py-2 border border-slate-600/50 rounded-lg text-sm hover:bg-slate-700/50 transition">
                Copy DID
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
