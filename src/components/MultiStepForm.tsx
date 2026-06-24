"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, ArrowRight, ArrowLeft } from 'lucide-react';

type FormData = {
  name: string;
  email: string;
  companySize: string;
  projectScope: string;
};

const steps = [
  { id: 'personal', title: 'Personal Info' },
  { id: 'business', title: 'Business Needs' },
  { id: 'review', title: 'Review & Submit' }
];

export default function MultiStepForm() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const { register, handleSubmit, trigger, getValues, formState: { errors } } = useForm<FormData>();

  const processNextStep = async () => {
    let isValid = false;
    
    if (currentStep === 0) {
      isValid = await trigger(['name', 'email']);
    } else if (currentStep === 1) {
      isValid = await trigger(['companySize', 'projectScope']);
    }

    if (isValid) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const processPreviousStep = () => {
    setCurrentStep(prev => prev - 1);
  };

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    console.log('Form payload submitted:', data);
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 50 : -50,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 50 : -50,
      opacity: 0
    })
  };

  if (isSuccess) {
    return (
      <div className="w-full max-w-xl mx-auto py-24 px-6 text-center">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="glass-panel p-12 rounded-3xl flex flex-col items-center"
        >
          <div className="w-20 h-20 bg-brand-500/20 text-brand-500 rounded-full flex items-center justify-center mb-6">
            <CheckCircle className="w-10 h-10" />
          </div>
          <h2 className="text-3xl font-light mb-4">Request Received</h2>
          <p className="text-gray-400">Our enterprise team will review your application and contact you shortly.</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-xl mx-auto py-24 px-6">
      
      <div className="mb-12">
        <h2 className="text-4xl font-light mb-4">Intake Wizard</h2>
        
        {/* Progress Bar */}
        <div className="flex gap-2 mt-8">
          {steps.map((step, idx) => (
            <div key={step.id} className="flex-1">
              <div className={`h-1 rounded-full transition-colors duration-500 ${idx <= currentStep ? 'bg-brand-500' : 'bg-white/10'}`} />
              <div className={`text-xs mt-2 transition-colors ${idx <= currentStep ? 'text-brand-500' : 'text-gray-500'}`}>
                {step.title}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-panel p-8 rounded-3xl relative overflow-hidden min-h-[400px]">
        <AnimatePresence mode="wait" custom={1}>
          
          {currentStep === 0 && (
            <motion.div
              key="step0"
              custom={1}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="absolute inset-0 p-8"
            >
              <div className="space-y-6">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Full Name</label>
                  <input 
                    {...register("name", { required: "Name is required" })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white focus:border-brand-500 focus:outline-none transition-colors"
                  />
                  {errors.name && <span className="text-red-400 text-xs mt-1 block">{errors.name.message}</span>}
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Work Email</label>
                  <input 
                    {...register("email", { 
                      required: "Email is required",
                      pattern: { value: /^\S+@\S+$/i, message: "Invalid email" }
                    })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white focus:border-brand-500 focus:outline-none transition-colors"
                  />
                  {errors.email && <span className="text-red-400 text-xs mt-1 block">{errors.email.message}</span>}
                </div>
              </div>
            </motion.div>
          )}

          {currentStep === 1 && (
            <motion.div
              key="step1"
              custom={1}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="absolute inset-0 p-8"
            >
              <div className="space-y-6">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Company Size</label>
                  <select 
                    {...register("companySize", { required: "Please select a size" })}
                    className="w-full bg-[#111827] border border-white/10 rounded-xl p-3 text-white focus:border-brand-500 focus:outline-none transition-colors"
                  >
                    <option value="">Select size...</option>
                    <option value="1-10">1-10 employees</option>
                    <option value="11-50">11-50 employees</option>
                    <option value="51-200">51-200 employees</option>
                    <option value="200+">200+ employees</option>
                  </select>
                  {errors.companySize && <span className="text-red-400 text-xs mt-1 block">{errors.companySize.message}</span>}
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Project Scope</label>
                  <textarea 
                    {...register("projectScope", { required: "Please describe your scope" })}
                    rows={4}
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white focus:border-brand-500 focus:outline-none transition-colors"
                  />
                  {errors.projectScope && <span className="text-red-400 text-xs mt-1 block">{errors.projectScope.message}</span>}
                </div>
              </div>
            </motion.div>
          )}

          {currentStep === 2 && (
            <motion.div
              key="step2"
              custom={1}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="absolute inset-0 p-8"
            >
              <div className="space-y-6">
                <h3 className="text-xl mb-4 text-brand-500">Review Information</h3>
                <div className="space-y-4 text-sm bg-white/5 p-6 rounded-xl">
                  <p><span className="text-gray-500 w-24 inline-block">Name:</span> {getValues("name")}</p>
                  <p><span className="text-gray-500 w-24 inline-block">Email:</span> {getValues("email")}</p>
                  <p><span className="text-gray-500 w-24 inline-block">Size:</span> {getValues("companySize")}</p>
                  <p><span className="text-gray-500 w-24 inline-block align-top">Scope:</span> <span className="inline-block max-w-[200px] truncate">{getValues("projectScope")}</span></p>
                </div>
              </div>
            </motion.div>
          )}

        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="absolute bottom-8 left-8 right-8 flex justify-between pt-6 border-t border-white/10">
          <button 
            onClick={processPreviousStep}
            disabled={currentStep === 0 || isSubmitting}
            className={`flex items-center gap-2 text-sm transition-colors ${currentStep === 0 ? 'opacity-0 pointer-events-none' : 'text-gray-400 hover:text-white'}`}
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
          
          {currentStep < steps.length - 1 ? (
            <button 
              onClick={processNextStep}
              className="bg-white text-black px-6 py-2 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors flex items-center gap-2"
            >
              Next Step <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button 
              onClick={handleSubmit(onSubmit)}
              disabled={isSubmitting}
              className="bg-brand-500 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-brand-600 transition-colors flex items-center gap-2"
            >
              {isSubmitting ? 'Processing...' : 'Submit Request'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
