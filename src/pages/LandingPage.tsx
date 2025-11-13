import { Shield, Lock, Globe, Zap, ArrowRight, CheckCircle } from 'lucide-react';
import { PageType } from '../App';

interface LandingPageProps {
  onNavigate: (page: PageType) => void;
}

export default function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      <nav className="fixed top-0 w-full z-50 glass-effect">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Shield className="w-8 h-8 text-blue-400" />
            <span className="text-xl font-bold gradient-text">IdentityVault</span>
          </div>
          <button
            onClick={() => onNavigate('login')}
            className="px-6 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all"
          >
            Get Started
          </button>
        </div>
      </nav>

      <main className="pt-20">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Your Identity, <span className="gradient-text">Your Control</span>
              </h1>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Reclaim ownership of your digital identity. Store, manage, and share your credentials securely on the blockchain without relying on centralized authorities.
              </p>
              <div className="flex gap-4 mb-12">
                <button
                  onClick={() => onNavigate('login')}
                  className="px-8 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all flex items-center gap-2"
                >
                  Start Now
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => onNavigate('login')}
                  className="px-8 py-3 border border-blue-400 rounded-lg font-semibold hover:bg-blue-400/10 transition-all"
                >
                  Learn More
                </button>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1">Self-Sovereign Identity</h3>
                    <p className="text-gray-400 text-sm">Complete ownership of your digital identity without intermediaries</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1">Blockchain Secured</h3>
                    <p className="text-gray-400 text-sm">Verifiable credentials anchored to blockchain for transparency</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1">Privacy First</h3>
                    <p className="text-gray-400 text-sm">Share only what you want, when you want, with cryptographic proof</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl blur-2xl opacity-30"></div>
              <div className="relative glass-effect rounded-2xl p-8 space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-4 bg-slate-800/50 rounded-lg border border-blue-500/30">
                    <Shield className="w-6 h-6 text-blue-400" />
                    <div>
                      <p className="text-sm text-gray-400">Decentralized Identifiers</p>
                      <p className="font-semibold">DIDs</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-slate-800/50 rounded-lg border border-cyan-500/30">
                    <Lock className="w-6 h-6 text-cyan-400" />
                    <div>
                      <p className="text-sm text-gray-400">Verifiable Credentials</p>
                      <p className="font-semibold">VCs</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-slate-800/50 rounded-lg border border-blue-500/30">
                    <Globe className="w-6 h-6 text-blue-400" />
                    <div>
                      <p className="text-sm text-gray-400">Web3 Ecosystem</p>
                      <p className="font-semibold">Interoperable</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-slate-800/50 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-4">Features</h2>
            <p className="text-center text-gray-400 mb-16 max-w-2xl mx-auto">Everything you need to manage your digital identity securely</p>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="card-hover glass-effect rounded-xl p-8">
                <Zap className="w-12 h-12 text-blue-400 mb-4" />
                <h3 className="text-xl font-semibold mb-3">Fast & Efficient</h3>
                <p className="text-gray-400">Lightning-fast credential verification and sharing powered by blockchain technology</p>
              </div>

              <div className="card-hover glass-effect rounded-xl p-8">
                <Lock className="w-12 h-12 text-cyan-400 mb-4" />
                <h3 className="text-xl font-semibold mb-3">Military Grade Security</h3>
                <p className="text-gray-400">End-to-end encryption with cryptographic proof for all your sensitive data</p>
              </div>

              <div className="card-hover glass-effect rounded-xl p-8">
                <Globe className="w-12 h-12 text-blue-400 mb-4" />
                <h3 className="text-xl font-semibold mb-3">Truly Decentralized</h3>
                <p className="text-gray-400">No central authority. Your data is yours alone, stored securely on blockchain</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="glass-effect rounded-2xl p-12 text-center">
              <h2 className="text-4xl font-bold mb-6">Ready to Own Your Identity?</h2>
              <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
                Join thousands of users who have already taken control of their digital identity
              </p>
              <button
                onClick={() => onNavigate('login')}
                className="px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg font-semibold text-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all inline-flex items-center gap-2"
              >
                Get Started Now
                <ArrowRight className="w-6 h-6" />
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-700/50 py-8 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Shield className="w-6 h-6 text-blue-400" />
                <span className="font-bold gradient-text">IdentityVault</span>
              </div>
              <p className="text-gray-400 text-sm">Decentralized identity for a trustless world</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-blue-400 transition">Features</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">Pricing</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">Security</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Docs</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-blue-400 transition">Developer</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">API</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">Guides</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-blue-400 transition">About</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">Blog</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-700/50 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2024 IdentityVault. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
