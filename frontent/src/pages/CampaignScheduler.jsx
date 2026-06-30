import { useState, useRef } from 'react';
import { ArrowRight, ArrowLeft, CheckCircle2, Calendar, Mail } from 'lucide-react';
import { mockTemplates, mockAudiences } from '../data/mockData';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const steps = ['Setup', 'Content', 'Audience', 'Review'];

const CampaignScheduler = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef(null);
  
  // The central state holding all our form data
  const [formData, setFormData] = useState({
    campaignName: '',
    subjectLine: '',
    templateId: '',
    audienceId: '',
    sendDate: '',
  });

  // Animate the form content every time the step changes
  useGSAP(() => {
    gsap.fromTo(formRef.current, 
      { opacity: 0, x: 20 }, 
      { opacity: 1, x: 0, duration: 0.4, ease: "power2.out" }
    );
  }, [currentStep]);

  const handleNext = () => setCurrentStep((prev) => Math.min(prev + 1, 4));
  const handlePrev = () => setCurrentStep((prev) => Math.max(prev - 1, 1));

  const updateForm = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // --- NEW: Backend Integration Function ---
  const handleSchedule = async () => {
    setIsSubmitting(true);
    try {
      const response = await fetch('http://localhost:9909/api/campaigns', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      
      if (result.success) {
        // Redirect to dashboard to see the new data live
        window.location.href = '/dashboard'; 
      } else {
        alert("Error saving campaign: " + result.message);
        setIsSubmitting(false);
      }
    } catch (error) {
      console.error("Error scheduling campaign:", error);
      alert("Network error. Is your backend server running on port 9909?");
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto text-gray-300">
      {/* Progress Stepper UI */}
      <div className="mb-8">
        <div className="flex items-center justify-between relative">
          <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-full h-1 bg-gray-800 -z-10"></div>
          <div className="absolute left-0 top-1/2 transform -translate-y-1/2 h-1 bg-blue-600 transition-all duration-300 -z-10" 
               style={{ width: `${((currentStep - 1) / 3) * 100}%` }}></div>
          
          {steps.map((step, index) => {
            const stepNum = index + 1;
            const isActive = stepNum === currentStep;
            const isCompleted = stepNum < currentStep;

            return (
              <div key={step} className="flex flex-col items-center bg-[#13151a] px-2 rounded-full">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold border-2 transition-colors ${
                  isActive ? 'border-blue-600 bg-blue-600 text-white' : 
                  isCompleted ? 'border-blue-600 bg-[#1a1c23] text-blue-500' : 
                  'border-gray-700 bg-[#1a1c23] text-gray-500'
                }`}>
                  {isCompleted ? <CheckCircle2 size={20} /> : stepNum}
                </div>
                <span className={`mt-2 text-sm font-medium ${isActive ? 'text-blue-500' : 'text-gray-500'}`}>
                  {step}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Form Area */}
      <div className="bg-[#1a1c23] rounded-xl shadow-lg border border-gray-800 p-8 min-h-[400px] flex flex-col justify-between">
        
        {/* Dynamic Content based on Step */}
        <div ref={formRef} className="flex-1">
          {currentStep === 1 && (
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white">Campaign Setup</h3>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Internal Campaign Name</label>
                <input 
                  type="text" 
                  className="w-full p-3 bg-[#13151a] border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-white transition-all"
                  placeholder="e.g., Summer Promo 2026"
                  value={formData.campaignName}
                  onChange={(e) => updateForm('campaignName', e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Email Subject Line</label>
                <input 
                  type="text" 
                  className="w-full p-3 bg-[#13151a] border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-white transition-all"
                  placeholder="Huge savings inside! 🎁"
                  value={formData.subjectLine}
                  onChange={(e) => updateForm('subjectLine', e.target.value)}
                />
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white">Select Template</h3>
              <div className="grid gap-4">
                {mockTemplates.map(template => (
                  <div 
                    key={template.id}
                    onClick={() => updateForm('templateId', template.id)}
                    className={`p-4 border-2 rounded-xl cursor-pointer transition-all flex items-center justify-between ${
                      formData.templateId === template.id ? 'border-blue-500 bg-blue-500/10' : 'border-gray-700 bg-[#13151a] hover:border-gray-500'
                    }`}
                  >
                    <div>
                      <h4 className="font-semibold text-white">{template.name}</h4>
                      <p className="text-sm text-gray-400">Type: {template.type} • Edited {template.lastEdited}</p>
                    </div>
                    {formData.templateId === template.id && <CheckCircle2 className="text-blue-500" />}
                  </div>
                ))}
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white">Select Audience</h3>
              <div className="grid gap-4">
                {mockAudiences.map(audience => (
                  <div 
                    key={audience.id}
                    onClick={() => updateForm('audienceId', audience.id)}
                    className={`p-4 border-2 rounded-xl cursor-pointer transition-all flex items-center justify-between ${
                      formData.audienceId === audience.id ? 'border-blue-500 bg-blue-500/10' : 'border-gray-700 bg-[#13151a] hover:border-gray-500'
                    }`}
                  >
                    <div>
                      <h4 className="font-semibold text-white">{audience.name}</h4>
                      <p className="text-sm text-gray-400">{audience.count.toLocaleString()} recipients</p>
                    </div>
                    {formData.audienceId === audience.id && <CheckCircle2 className="text-blue-500" />}
                  </div>
                ))}
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white">Review & Schedule</h3>
              
              <div className="bg-[#13151a] p-6 rounded-xl border border-gray-800 space-y-4">
                <div className="grid grid-cols-3 gap-4 border-b border-gray-800 pb-4">
                  <div className="text-gray-500 text-sm">Campaign Name</div>
                  <div className="col-span-2 font-medium text-white">{formData.campaignName || 'Not set'}</div>
                </div>
                <div className="grid grid-cols-3 gap-4 border-b border-gray-800 pb-4">
                  <div className="text-gray-500 text-sm">Subject Line</div>
                  <div className="col-span-2 font-medium text-white">{formData.subjectLine || 'Not set'}</div>
                </div>
                <div className="grid grid-cols-3 gap-4 border-b border-gray-800 pb-4">
                  <div className="text-gray-500 text-sm">Template</div>
                  <div className="col-span-2 font-medium text-white">
                    {mockTemplates.find(t => t.id === formData.templateId)?.name || 'Not set'}
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-gray-500 text-sm">Audience</div>
                  <div className="col-span-2 font-medium text-white">
                    {mockAudiences.find(a => a.id === formData.audienceId)?.name || 'Not set'}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Schedule Send Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={20} />
                  <input 
                    type="datetime-local" 
                    className="w-full pl-10 p-3 bg-[#13151a] border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-white transition-all style-color-scheme-dark"
                    value={formData.sendDate}
                    onChange={(e) => updateForm('sendDate', e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Navigation Buttons */}
        <div className="mt-8 pt-6 border-t border-gray-800 flex justify-between">
          <button 
            onClick={handlePrev}
            disabled={currentStep === 1 || isSubmitting}
            className={`flex items-center px-6 py-3 rounded-lg font-medium transition-colors ${
              currentStep === 1 ? 'text-gray-600 cursor-not-allowed' : 'text-gray-400 hover:bg-gray-800'
            }`}
          >
            <ArrowLeft size={20} className="mr-2" /> Back
          </button>

          {currentStep < 4 ? (
            <button 
              onClick={handleNext}
              className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-sm"
            >
              Continue <ArrowRight size={20} className="ml-2" />
            </button>
          ) : (
            <button 
              onClick={handleSchedule}
              disabled={isSubmitting}
              className={`flex items-center px-8 py-3 rounded-lg font-bold transition-colors shadow-md ${
                isSubmitting ? 'bg-green-800 text-gray-300 cursor-not-allowed' : 'bg-green-600 text-white hover:bg-green-700'
              }`}
            >
              <Mail size={20} className="mr-2" /> 
              {isSubmitting ? 'Scheduling...' : 'Schedule Campaign'}
            </button>
          )}
        </div>

      </div>
    </div>
  );
};

export default CampaignScheduler;