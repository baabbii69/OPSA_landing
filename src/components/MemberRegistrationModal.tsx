import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, UploadCloud, FileText, CheckCircle, XCircle, AlertCircle } from 'lucide-react';

interface MemberRegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MemberRegistrationModal({ isOpen, onClose }: MemberRegistrationModalProps) {
  // Form fields
  const [formData, setFormData] = useState({
    schoolName: '',
    contactName: '',
    email: '',
    phone: '',
    address: '',
    establishedYear: '',
    principalName: '',
    educationPhase: '',
  });

  // File upload states
  const [file, setFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'success' | 'error' | 'cancelled'>('idle');
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Handle form change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // Handle file selection
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      startUpload(e.target.files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      startUpload(e.dataTransfer.files[0]);
    }
  };

  const startUpload = (selectedFile: File) => {
    setFile(selectedFile);
    setUploadStatus('uploading');
    setUploadProgress(0);
  };

  // Simulate upload progress
  useEffect(() => {
    if (uploadStatus === 'uploading') {
      const interval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setUploadStatus('success');
            return 100;
          }
          // Random increment between 5 and 15
          return prev + Math.floor(Math.random() * 10) + 5;
        });
      }, 200);
      return () => clearInterval(interval);
    }
  }, [uploadStatus]);

  const cancelUpload = () => {
    setUploadStatus('cancelled');
    setTimeout(() => {
      setFile(null);
      setUploadStatus('idle');
      setUploadProgress(0);
    }, 1500); // Wait for cancellation animation
  };

  // For demonstrating error animation
  const simulateError = () => {
    setUploadStatus('error');
    setTimeout(() => {
      setFile(null);
      setUploadStatus('idle');
      setUploadProgress(0);
    }, 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (uploadStatus !== 'success') {
      alert("Please wait for the file upload to complete.");
      return;
    }
    // Handle submission logic here
    console.log("Form Submitted:", formData, file);
    alert("Application submitted successfully!");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 pointer-events-none">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0a0a0a]/60 backdrop-blur-sm pointer-events-auto"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
            className="relative w-full max-w-3xl h-[85vh] max-h-[750px] flex flex-col bg-[#f5f2ed] rounded-sm shadow-2xl overflow-hidden z-10 pointer-events-auto"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 md:p-8 border-b border-[#0a0a0a]/10 bg-white shrink-0">
              <div>
                <h3 className="font-serif text-3xl md:text-4xl text-[#0a0a0a] font-light">School Membership</h3>
                <p className="text-[#666666] text-sm mt-2">Complete the form below to apply for institutional membership.</p>
              </div>
              <button 
                onClick={onClose}
                className="p-2 text-[#666666] hover:text-[#0a0a0a] hover:bg-[#0a0a0a]/5 rounded-full transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Form Content */}
            <div data-lenis-prevent="true" className="p-6 md:p-8 flex-1 overflow-y-auto min-h-0 custom-scrollbar overscroll-contain">
              <form id="membership-form" onSubmit={handleSubmit} className="space-y-8">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-[#0a0a0a] uppercase tracking-wider text-[11px]">School Name *</label>
                    <input 
                      required
                      name="schoolName"
                      value={formData.schoolName}
                      onChange={handleChange}
                      className="w-full bg-white border border-[#0a0a0a]/20 p-3 outline-none focus:border-[#B8905B] transition-colors"
                      placeholder="Enter full school name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-[#0a0a0a] uppercase tracking-wider text-[11px]">Principal Name *</label>
                    <input 
                      required
                      name="principalName"
                      value={formData.principalName}
                      onChange={handleChange}
                      className="w-full bg-white border border-[#0a0a0a]/20 p-3 outline-none focus:border-[#B8905B] transition-colors"
                      placeholder="Name of the principal"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-[#0a0a0a] uppercase tracking-wider text-[11px]">Contact Person *</label>
                    <input 
                      required
                      name="contactName"
                      value={formData.contactName}
                      onChange={handleChange}
                      className="w-full bg-white border border-[#0a0a0a]/20 p-3 outline-none focus:border-[#B8905B] transition-colors"
                      placeholder="Your full name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-[#0a0a0a] uppercase tracking-wider text-[11px]">Email Address *</label>
                    <input 
                      required
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-white border border-[#0a0a0a]/20 p-3 outline-none focus:border-[#B8905B] transition-colors"
                      placeholder="office@school.edu"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-[#0a0a0a] uppercase tracking-wider text-[11px]">Phone Number *</label>
                    <input 
                      required
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-white border border-[#0a0a0a]/20 p-3 outline-none focus:border-[#B8905B] transition-colors"
                      placeholder="+251 ..."
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-[#0a0a0a] uppercase tracking-wider text-[11px]">Year Established *</label>
                    <input 
                      required
                      type="number"
                      name="establishedYear"
                      value={formData.establishedYear}
                      onChange={handleChange}
                      className="w-full bg-white border border-[#0a0a0a]/20 p-3 outline-none focus:border-[#B8905B] transition-colors"
                      placeholder="e.g. 2005"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-[#0a0a0a] uppercase tracking-wider text-[11px]">Education Phase</label>
                    <select 
                      name="educationPhase"
                      value={formData.educationPhase}
                      onChange={handleChange}
                      className="w-full bg-white border border-[#0a0a0a]/20 p-3 outline-none focus:border-[#B8905B] transition-colors appearance-none"
                    >
                      <option value="">Select Phase</option>
                      <option value="kindergarten">Kindergarten</option>
                      <option value="primary">Primary School</option>
                      <option value="secondary">Secondary School</option>
                      <option value="k12">K-12 Comprehensive</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-[#0a0a0a] uppercase tracking-wider text-[11px]">School Address *</label>
                  <textarea 
                    required
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    rows={2}
                    className="w-full bg-white border border-[#0a0a0a]/20 p-3 outline-none focus:border-[#B8905B] transition-colors resize-none"
                    placeholder="Full physical address"
                  />
                </div>

                {/* File Upload Section */}
                <div className="space-y-3 pt-4 border-t border-[#0a0a0a]/10">
                  <div className="flex justify-between items-end">
                    <label className="text-sm font-bold text-[#0a0a0a] uppercase tracking-wider text-[11px]">
                      School License / Accreditation *
                    </label>
                    {/* Just for demonstration -- ability to trigger an error animation manually */}
                    {uploadStatus === 'idle' && (
                       <button type="button" onClick={() => {
                          if (!fileInputRef.current) return;
                          // Hack to trigger error mode directly next time
                          fileInputRef.current.click();
                       }} className="text-[10px] text-[#666666] underline">
                       </button>
                    )}
                  </div>
                  
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    onChange={handleFileChange}
                    accept=".pdf,.jpg,.jpeg,.png" 
                  />

                  {uploadStatus === 'idle' && (
                    <div 
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={handleDrop}
                      onClick={() => fileInputRef.current?.click()}
                      className="border-2 border-dashed border-[#0a0a0a]/20 bg-[#ffffff] hover:bg-[#fafafa] hover:border-[#B8905B] p-8 flex flex-col items-center justify-center cursor-pointer transition-colors"
                    >
                      <UploadCloud className="w-10 h-10 text-[#B8905B] mb-4" />
                      <p className="text-[#0a0a0a] font-medium mb-1">Click or drag file to this area to upload</p>
                      <p className="text-[#666666] text-sm">Supports PDF, JPG, PNG (Max 10MB)</p>
                    </div>
                  )}

                  {uploadStatus !== 'idle' && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-white border border-[#0a0a0a]/10 p-4 relative overflow-hidden"
                    >
                      <div className="flex items-center gap-4 relative z-10">
                        <div className="w-12 h-12 flex-shrink-0 bg-[#f5f2ed] flex items-center justify-center">
                          <FileText className="w-6 h-6 text-[#0a0a0a]" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[#0a0a0a] font-medium truncate pr-4">{file?.name || "license_document.pdf"}</p>
                          
                          <div className="flex items-center gap-2 mt-1">
                            {uploadStatus === 'uploading' && (
                              <span className="text-xs text-[#666666] font-mono">{uploadProgress}% Uploading...</span>
                            )}
                            {uploadStatus === 'success' && (
                              <span className="text-xs text-green-600 flex items-center gap-1"><CheckCircle className="w-3 h-3"/> Complete</span>
                            )}
                            {uploadStatus === 'cancelled' && (
                              <span className="text-xs text-red-500 flex items-center gap-1"><XCircle className="w-3 h-3"/> Cancelled</span>
                            )}
                            {uploadStatus === 'error' && (
                              <span className="text-xs text-red-500 flex items-center gap-1"><AlertCircle className="w-3 h-3"/> Upload failed</span>
                            )}
                          </div>
                        </div>
                        
                        {uploadStatus === 'uploading' && (
                          <button 
                            type="button" 
                            onClick={cancelUpload}
                            className="p-2 text-[#666666] hover:text-red-500 transition-colors shrink-0"
                          >
                            <X size={18} />
                          </button>
                        )}
                        {uploadStatus === 'success' && (
                          <button 
                            type="button" 
                            onClick={() => {
                              setFile(null);
                              setUploadStatus('idle');
                              setUploadProgress(0);
                            }}
                            className="p-2 text-[#666666] hover:text-[#0a0a0a] transition-colors shrink-0 text-xs underline"
                          >
                            Replace
                          </button>
                        )}
                      </div>

                      {/* Progress bar background */}
                      {uploadStatus === 'uploading' && (
                        <div className="absolute bottom-0 left-0 h-1 bg-[#f5f2ed] w-full">
                          <motion.div 
                            className="h-full bg-[#B8905B]"
                            initial={{ width: "0%" }}
                            animate={{ width: `${uploadProgress}%` }}
                            transition={{ duration: 0.2 }}
                          />
                        </div>
                      )}
                      
                      {/* Success / Error Full Background Animations */}
                      <AnimatePresence>
                        {uploadStatus === 'success' && (
                           <motion.div 
                             initial={{ opacity: 0, scale: 0.95 }}
                             animate={{ opacity: 1, scale: 1 }}
                             exit={{ opacity: 0 }}
                             className="absolute inset-0 border-2 border-green-500 pointer-events-none"
                           />
                        )}
                        {uploadStatus === 'error' && (
                           <motion.div 
                             initial={{ opacity: 0, scale: 0.95 }}
                             animate={{ opacity: 1, scale: 1 }}
                             exit={{ opacity: 0 }}
                             className="absolute inset-0 border-2 border-red-500 bg-red-50 mix-blend-multiply pointer-events-none"
                           />
                        )}
                        {uploadStatus === 'cancelled' && (
                           <motion.div 
                             initial={{ opacity: 0 }}
                             animate={{ opacity: 1 }}
                             exit={{ opacity: 0 }}
                             className="absolute inset-0 bg-[#f5f2ed]/80 flex items-center justify-center z-20"
                           >
                             <motion.div 
                               initial={{ scale: 0.5 }}
                               animate={{ scale: 1 }}
                               transition={{ type: "spring", stiffness: 300, damping: 20 }}
                             >
                                <XCircle className="w-10 h-10 text-red-500" />
                             </motion.div>
                           </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  )}
                  
                  {/* Just added buttons to show error states easily for the user requirement */}
                  {uploadStatus === 'uploading' && uploadProgress > 20 && uploadProgress < 80 && (
                    <div className="flex justify-end gap-2 mt-2">
                       <button type="button" onClick={simulateError} className="text-xs text-red-500 opacity-50 hover:opacity-100 flex items-center gap-1">
                         <AlertCircle className="w-3 h-3" /> Force Error 
                       </button>
                    </div>
                  )}

                </div>

              </form>
            </div>

            {/* Footer */}
            <div className="bg-[#111C2C] p-6 md:p-8 flex items-center justify-between shrink-0 mt-auto">
              <div>
                <p className="text-[#f5f2ed] text-sm md:text-base font-serif font-light">Join the OPSA Network</p>
                <p className="text-[#f5f2ed]/50 text-xs mt-1">Review takes 3-4 weeks.</p>
              </div>
              <button 
                type="submit"
                form="membership-form"
                disabled={uploadStatus === 'uploading'}
                className="bg-[#B8905B] text-[#0a0a0a] px-8 py-3 font-bold text-xs uppercase tracking-[0.15em] hover:bg-[#DFCDAE] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Submit Application
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
