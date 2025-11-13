import { LogOut, ArrowLeft, Upload, File, X, CheckCircle } from 'lucide-react';
import { useState } from 'react';
import { PageType } from '../App';

interface User {
  id: string;
  email: string;
  did: string;
  name: string;
}

interface AddCredentialPageProps {
  user: User;
  onNavigate: (page: PageType) => void;
  onLogout: () => void;
}

export default function AddCredentialPage({ user, onNavigate, onLogout }: AddCredentialPageProps) {
  const [step, setStep] = useState(1);
  const [files, setFiles] = useState<File[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState({
    credentialType: '',
    credentialName: '',
    issuer: '',
    issueDate: '',
    expiryDate: '',
    description: '',
  });

  const credentialTypes = [
    'Identity',
    'Education',
    'License',
    'Employment',
    'Health',
    'Financial',
    'Other'
  ];

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const newFiles = Array.from(e.dataTransfer.files);
      setFiles(prev => [...prev, ...newFiles]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setFiles(prev => [...prev, ...newFiles]);
    }
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleNext = () => {
    if (step === 1 && files.length === 0) {
      alert('Please upload at least one file');
      return;
    }
    if (step === 2 && !formData.credentialType) {
      alert('Please select a credential type');
      return;
    }
    setStep(step + 1);
  };

  const handleSubmit = async () => {
    setIsProcessing(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setStep(4);
    } catch (error) {
      alert('Error processing credential');
    } finally {
      setIsProcessing(false);
    }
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
              <h1 className="text-xl font-bold">Add New Credential</h1>
              <p className="text-xs text-gray-400">{user.name}</p>
            </div>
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
        <div className="glass-effect rounded-xl p-8">
          <div className="mb-12">
            <div className="flex justify-between mb-4">
              {[1, 2, 3].map(s => (
                <div
                  key={s}
                  className={`flex-1 h-2 rounded-full mx-1 transition ${
                    s <= step ? 'bg-blue-500' : 'bg-slate-700'
                  }`}
                ></div>
              ))}
            </div>
            <div className="flex justify-between text-sm">
              <span className="font-medium">Upload Files</span>
              <span className="font-medium">Credential Info</span>
              <span className="font-medium">Review & Submit</span>
            </div>
          </div>

          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-2">Upload Your Documents</h2>
                <p className="text-gray-400">Upload one or more documents that prove this credential</p>
              </div>

              <div
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-xl p-12 text-center transition cursor-pointer ${
                  dragActive
                    ? 'border-blue-500 bg-blue-500/20'
                    : 'border-slate-600 hover:border-blue-500/50'
                }`}
              >
                <Upload className="w-16 h-16 mx-auto mb-4 text-blue-400" />
                <h3 className="text-xl font-semibold mb-2">Drag files here or click to browse</h3>
                <p className="text-gray-400 mb-4">Supported formats: PDF, JPG, PNG, DOC (Max 10MB)</p>
                <input
                  type="file"
                  multiple
                  onChange={handleFileInput}
                  className="hidden"
                  id="file-input"
                  accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                />
                <label
                  htmlFor="file-input"
                  className="inline-block px-6 py-2 bg-blue-500 rounded-lg font-semibold hover:bg-blue-600 transition cursor-pointer"
                >
                  Choose Files
                </label>
              </div>

              {files.length > 0 && (
                <div className="space-y-3">
                  <h3 className="font-semibold mb-3">Uploaded Files ({files.length})</h3>
                  {files.map((file, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg border border-slate-600/50"
                    >
                      <div className="flex items-center gap-3">
                        <File className="w-6 h-6 text-blue-400" />
                        <div>
                          <p className="font-medium">{file.name}</p>
                          <p className="text-xs text-gray-400">{(file.size / 1024).toFixed(2)} KB</p>
                        </div>
                      </div>
                      <button
                        onClick={() => removeFile(index)}
                        className="p-2 hover:bg-red-500/20 rounded-lg transition"
                      >
                        <X className="w-5 h-5 text-red-400" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <button
                onClick={handleNext}
                className="w-full py-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all"
              >
                Next Step
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-2">Credential Information</h2>
                <p className="text-gray-400">Provide details about your credential</p>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Credential Type *</label>
                <select
                  name="credentialType"
                  value={formData.credentialType}
                  onChange={handleInputChange}
                  className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
                >
                  <option value="">Select a type</option>
                  {credentialTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Credential Name *</label>
                <input
                  type="text"
                  name="credentialName"
                  value={formData.credentialName}
                  onChange={handleInputChange}
                  placeholder="e.g., Bachelor of Science"
                  className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Issuer Organization *</label>
                <input
                  type="text"
                  name="issuer"
                  value={formData.issuer}
                  onChange={handleInputChange}
                  placeholder="e.g., Stanford University"
                  className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Issue Date</label>
                  <input
                    type="date"
                    name="issueDate"
                    value={formData.issueDate}
                    onChange={handleInputChange}
                    className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Expiry Date</label>
                  <input
                    type="date"
                    name="expiryDate"
                    value={formData.expiryDate}
                    onChange={handleInputChange}
                    className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Add any additional details about this credential..."
                  rows={4}
                  className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition resize-none"
                ></textarea>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setStep(1)}
                  className="flex-1 py-3 border border-slate-600 rounded-lg font-semibold hover:bg-slate-700/50 transition"
                >
                  Back
                </button>
                <button
                  onClick={handleNext}
                  className="flex-1 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all"
                >
                  Review
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-2">Review Your Credential</h2>
                <p className="text-gray-400">Please review the information before submitting</p>
              </div>

              <div className="space-y-4">
                <div className="p-4 bg-slate-700/50 rounded-lg">
                  <h3 className="text-sm text-gray-400 mb-1">Credential Type</h3>
                  <p className="font-semibold">{formData.credentialType}</p>
                </div>

                <div className="p-4 bg-slate-700/50 rounded-lg">
                  <h3 className="text-sm text-gray-400 mb-1">Name</h3>
                  <p className="font-semibold">{formData.credentialName}</p>
                </div>

                <div className="p-4 bg-slate-700/50 rounded-lg">
                  <h3 className="text-sm text-gray-400 mb-1">Issuer</h3>
                  <p className="font-semibold">{formData.issuer}</p>
                </div>

                <div className="p-4 bg-slate-700/50 rounded-lg">
                  <h3 className="text-sm text-gray-400 mb-1">Files Uploaded</h3>
                  <p className="font-semibold">{files.length} file(s)</p>
                </div>
              </div>

              <div className="p-4 bg-blue-500/20 border border-blue-500/50 rounded-lg">
                <p className="text-sm text-blue-300">
                  Your credential will be verified and added to your vault. Once verified, you can share it with others.
                </p>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setStep(2)}
                  className="flex-1 py-3 border border-slate-600 rounded-lg font-semibold hover:bg-slate-700/50 transition"
                >
                  Back
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={isProcessing}
                  className="flex-1 py-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg font-semibold hover:shadow-lg hover:shadow-green-500/50 transition-all disabled:opacity-50"
                >
                  {isProcessing ? 'Processing...' : 'Submit Credential'}
                </button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="text-center space-y-6 py-12">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="w-10 h-10 text-green-400" />
              </div>
              <div>
                <h2 className="text-3xl font-bold mb-2">Credential Submitted!</h2>
                <p className="text-gray-400 max-w-md mx-auto">
                  Your credential has been successfully submitted for verification. We'll notify you once it's verified.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => onNavigate('vault')}
                  className="px-6 py-3 bg-blue-500 rounded-lg font-semibold hover:bg-blue-600 transition"
                >
                  View Vault
                </button>
                <button
                  onClick={() => onNavigate('dashboard')}
                  className="px-6 py-3 border border-blue-500/50 rounded-lg font-semibold hover:bg-blue-500/10 transition"
                >
                  Back to Dashboard
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
