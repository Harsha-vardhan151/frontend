import { Shield, LogOut, ArrowLeft, Copy, Check, Mail, Key, Lock, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { PageType } from '../App';

interface User {
  id: string;
  email: string;
  did: string;
  name: string;
}

interface DIDProfilePageProps {
  user: User;
  onNavigate: (page: PageType) => void;
  onLogout: () => void;
}

export default function DIDProfilePage({ user, onNavigate, onLogout }: DIDProfilePageProps) {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [showPrivateKey, setShowPrivateKey] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [editedName, setEditedName] = useState(user.name);

  const privateKey = 'sk_priv_xyzabc123def456ghi789jkl...';
  const publicKey = 'pk_pub_123def456ghi789jkl012mno345pqr...';

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSaveName = () => {
    setEditMode(false);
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
            <h1 className="text-xl font-bold">DID Profile</h1>
          </div>
          <button
            onClick={onLogout}
            className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-red-500/20 hover:text-red-400 transition"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="glass-effect rounded-xl p-8 mb-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8">
            <div className="flex items-end gap-4">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center">
                <Shield className="w-12 h-12 text-white" />
              </div>
              <div>
                {editMode ? (
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={editedName}
                      onChange={(e) => setEditedName(e.target.value)}
                      className="bg-slate-700/50 border border-blue-500 rounded-lg px-4 py-2 text-white focus:outline-none"
                    />
                    <button
                      onClick={handleSaveName}
                      className="px-4 py-2 bg-blue-500 rounded-lg font-semibold hover:bg-blue-600 transition"
                    >
                      Save
                    </button>
                  </div>
                ) : (
                  <h2 className="text-3xl font-bold mb-2">{user.name}</h2>
                )}
                <p className="text-gray-400">{user.email}</p>
              </div>
            </div>
            {!editMode && (
              <button
                onClick={() => setEditMode(true)}
                className="px-6 py-2 border border-blue-500/50 rounded-lg font-semibold hover:bg-blue-500/10 transition"
              >
                Edit Profile
              </button>
            )}
          </div>

          <div className="grid md:grid-cols-2 gap-4 p-4 bg-slate-700/30 rounded-lg border border-slate-600/50">
            <div>
              <p className="text-xs text-gray-500 mb-1">User ID</p>
              <p className="font-mono text-sm text-gray-300">{user.id}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Member Since</p>
              <p className="font-mono text-sm text-gray-300">January 2024</p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-effect rounded-xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <Key className="w-6 h-6 text-blue-400" />
              <h2 className="text-2xl font-bold">Decentralized Identifier (DID)</h2>
            </div>

            <div className="space-y-4">
              <div className="p-6 bg-slate-700/50 rounded-lg border border-slate-600/50">
                <p className="text-xs text-gray-500 mb-3">Your DID</p>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <code className="flex-1 text-sm text-cyan-400 break-all font-mono">{user.did}</code>
                  <button
                    onClick={() => copyToClipboard(user.did, 'did')}
                    className="flex-shrink-0 p-2 hover:bg-blue-500/20 rounded-lg transition"
                  >
                    {copiedField === 'did' ? (
                      <Check className="w-5 h-5 text-green-400" />
                    ) : (
                      <Copy className="w-5 h-5 text-blue-400" />
                    )}
                  </button>
                </div>
                <p className="text-xs text-gray-400">
                  This is your unique decentralized identifier on the blockchain. It never changes and is uniquely yours.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 bg-slate-700/50 rounded-lg">
                  <p className="text-xs text-gray-500 mb-2">DID Method</p>
                  <p className="font-semibold">web:email</p>
                </div>
                <div className="p-4 bg-slate-700/50 rounded-lg">
                  <p className="text-xs text-gray-500 mb-2">Status</p>
                  <p className="font-semibold text-green-400">Active & Verified</p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-effect rounded-xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <Lock className="w-6 h-6 text-cyan-400" />
              <h2 className="text-2xl font-bold">Cryptographic Keys</h2>
            </div>

            <div className="space-y-4">
              <div className="p-6 bg-slate-700/50 rounded-lg border border-slate-600/50">
                <p className="text-xs text-gray-500 mb-3">Public Key</p>
                <div className="flex items-center justify-between gap-4">
                  <code className="flex-1 text-sm text-blue-400 break-all font-mono">{publicKey}</code>
                  <button
                    onClick={() => copyToClipboard(publicKey, 'public')}
                    className="flex-shrink-0 p-2 hover:bg-blue-500/20 rounded-lg transition"
                  >
                    {copiedField === 'public' ? (
                      <Check className="w-5 h-5 text-green-400" />
                    ) : (
                      <Copy className="w-5 h-5 text-blue-400" />
                    )}
                  </button>
                </div>
                <p className="text-xs text-gray-400 mt-3">
                  Safe to share. Used by others to verify your credentials.
                </p>
              </div>

              <div className="p-6 bg-slate-700/50 rounded-lg border border-red-500/30">
                <div className="flex items-center justify-between gap-4 mb-3">
                  <div>
                    <p className="text-xs text-gray-500 mb-2">Private Key</p>
                    <p className="text-sm font-semibold text-red-400 flex items-center gap-2">
                      <Lock className="w-4 h-4" />
                      Do not share this key
                    </p>
                  </div>
                  <button
                    onClick={() => setShowPrivateKey(!showPrivateKey)}
                    className="flex-shrink-0 p-2 hover:bg-red-500/20 rounded-lg transition"
                  >
                    {showPrivateKey ? (
                      <EyeOff className="w-5 h-5 text-red-400" />
                    ) : (
                      <Eye className="w-5 h-5 text-red-400" />
                    )}
                  </button>
                </div>
                {showPrivateKey && (
                  <div className="flex items-center justify-between gap-4 mt-4 pt-4 border-t border-red-500/30">
                    <code className="flex-1 text-sm text-red-400 break-all font-mono">{privateKey}</code>
                    <button
                      onClick={() => copyToClipboard(privateKey, 'private')}
                      className="flex-shrink-0 p-2 hover:bg-red-500/20 rounded-lg transition"
                    >
                      {copiedField === 'private' ? (
                        <Check className="w-5 h-5 text-green-400" />
                      ) : (
                        <Copy className="w-5 h-5 text-red-400" />
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="glass-effect rounded-xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <Mail className="w-6 h-6 text-green-400" />
              <h2 className="text-2xl font-bold">Account Settings</h2>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-slate-700/50 rounded-lg">
                <p className="text-xs text-gray-500 mb-2">Email Address</p>
                <p className="font-semibold">{user.email}</p>
                <p className="text-xs text-gray-400 mt-2">Verified & Primary</p>
              </div>

              <div className="p-4 bg-slate-700/50 rounded-lg">
                <p className="text-xs text-gray-500 mb-2">Two-Factor Authentication</p>
                <div className="flex items-center justify-between">
                  <span className="font-semibold">Not enabled</span>
                  <button className="px-4 py-2 text-sm border border-green-500/50 text-green-400 rounded-lg hover:bg-green-500/10 transition">
                    Enable 2FA
                  </button>
                </div>
              </div>

              <div className="p-4 bg-slate-700/50 rounded-lg">
                <p className="text-xs text-gray-500 mb-2">Last Login</p>
                <p className="font-semibold">Today at 10:30 AM</p>
              </div>
            </div>
          </div>

          <div className="glass-effect rounded-xl p-8 border-l-4 border-yellow-400">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Lock className="w-5 h-5 text-yellow-400" />
              Security Recommendations
            </h3>
            <ul className="space-y-3">
              <li className="flex gap-3">
                <span className="text-yellow-400 font-bold">1.</span>
                <span className="text-gray-300">Never share your private key with anyone</span>
              </li>
              <li className="flex gap-3">
                <span className="text-yellow-400 font-bold">2.</span>
                <span className="text-gray-300">Store your private key in a secure location</span>
              </li>
              <li className="flex gap-3">
                <span className="text-yellow-400 font-bold">3.</span>
                <span className="text-gray-300">Enable two-factor authentication for extra security</span>
              </li>
              <li className="flex gap-3">
                <span className="text-yellow-400 font-bold">4.</span>
                <span className="text-gray-300">Regularly review your account activity</span>
              </li>
            </ul>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => onNavigate('dashboard')}
              className="flex-1 py-3 border border-slate-600 rounded-lg font-semibold hover:bg-slate-700/50 transition"
            >
              Back to Dashboard
            </button>
            <button className="flex-1 py-3 border border-red-500/50 text-red-400 rounded-lg font-semibold hover:bg-red-500/10 transition">
              Delete Account
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
