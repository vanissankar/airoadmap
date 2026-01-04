import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { CareerSelector } from '../components/CareerSelector';
import { LEARNING_STYLES, EXPERIENCE_LEVELS, TIME_OPTIONS, DURATION_OPTIONS } from '../data/careers';
import { generateRoadmap } from '../utils/roadmapGenerator';
import { ArrowRight, ArrowLeft } from 'lucide-react';

export const Onboarding = () => {
  const navigate = useNavigate();
  const { updateUser, updateRoadmap } = useUser();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    career: '',
    careerName: '',
    level: 'beginner',
    dailyTime: '30m',
    totalDuration: '3months',
    learningStyle: 'mixed',
    weakAreas: '',
  });

  const [customTime, setCustomTime] = useState('');
  const [showFileUpload, setShowFileUpload] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCareerSelect = (careerId, careerName, domain) => {
    setFormData(prev => ({
      ...prev,
      career: careerId,
      careerName: careerName
    }));
    setStep(2);
  };

  const handleNext = () => {
    if (step === 1 && !formData.name) {
      alert('Please enter your name');
      return;
    }
    if (step === 2 && !formData.career) {
      alert('Please select a career');
      return;
    }
    if (step === 3 && !formData.level) {
      alert('Please select your experience level');
      return;
    }
    setStep(step + 1);
  };

  const handlePrevious = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = () => {
    const timeValue = formData.dailyTime === 'custom' ? customTime : formData.dailyTime;
    
    const userData = {
      name: formData.name,
      career: formData.career,
      careerName: formData.careerName,
      level: formData.level,
      dailyTime: timeValue,
      totalDuration: formData.totalDuration,
      learningStyle: formData.learningStyle,
      weakAreas: formData.weakAreas.split(',').filter(a => a.trim()),
      createdAt: new Date().toISOString()
    };

    updateUser(userData);

    // Generate roadmap
    const roadmap = generateRoadmap(userData);
    updateRoadmap(roadmap);

    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex justify-between mb-3">
            {[1, 2, 3, 4, 5].map(i => (
              <div
                key={i}
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                  i <= step
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                }`}
              >
                {i}
              </div>
            ))}
          </div>
          <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300"
              style={{ width: `${(step / 5) * 100}%` }}
            />
          </div>
        </div>

        {/* Card */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-8 animate-fade-in">
          {/* Step 1: Name */}
          {step === 1 && (
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Welcome! 👋</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-8">What's your name?</p>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter your name"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                autoFocus
              />
            </div>
          )}

          {/* Step 2: Career Selection */}
          {step === 2 && (
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Select Your Career Goal 🎯</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-8">Choose from 50+ career paths</p>
              <CareerSelector onSelect={handleCareerSelect} />
            </div>
          )}

          {/* Step 3: Experience Level */}
          {step === 3 && (
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Your Experience Level 📊</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-8">Choose the level that matches your current skills</p>
              <div className="space-y-3">
                {EXPERIENCE_LEVELS.map(level => (
                  <label
                    key={level.id}
                    className="flex items-center p-4 rounded-lg border-2 cursor-pointer transition-all hover:border-blue-500"
                    style={{
                      borderColor: formData.level === level.id ? '#3B82F6' : '#e5e7eb',
                      backgroundColor: formData.level === level.id ? 'rgba(59, 130, 246, 0.1)' : 'transparent'
                    }}
                  >
                    <input
                      type="radio"
                      name="level"
                      value={level.id}
                      checked={formData.level === level.id}
                      onChange={handleInputChange}
                      className="w-4 h-4 text-blue-600"
                    />
                    <div className="ml-4">
                      <p className="font-semibold text-gray-900 dark:text-white">{level.name}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{level.description}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Time & Duration */}
          {step === 4 && (
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Learning Schedule ⏰</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-8">How much time can you dedicate daily?</p>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold mb-3 text-gray-900 dark:text-white">Daily Time Commitment</label>
                  <div className="grid grid-cols-3 gap-3">
                    {TIME_OPTIONS.map(time => (
                      <button
                        key={time.id}
                        onClick={() => setFormData(prev => ({ ...prev, dailyTime: time.id }))}
                        className={`p-3 rounded-lg font-semibold transition-all ${
                          formData.dailyTime === time.id
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-200'
                        }`}
                      >
                        {time.name}
                      </button>
                    ))}
                  </div>
                  {formData.dailyTime === 'custom' && (
                    <input
                      type="text"
                      placeholder="e.g., 45m"
                      value={customTime}
                      onChange={(e) => setCustomTime(e.target.value)}
                      className="mt-3 w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-3 text-gray-900 dark:text-white">Total Duration</label>
                  <div className="grid grid-cols-2 gap-3">
                    {DURATION_OPTIONS.map(duration => (
                      <button
                        key={duration.id}
                        onClick={() => setFormData(prev => ({ ...prev, totalDuration: duration.id }))}
                        className={`p-3 rounded-lg font-semibold transition-all ${
                          formData.totalDuration === duration.id
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-200'
                        }`}
                      >
                        {duration.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Learning Style & Preferences */}
          {step === 5 && (
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Learning Preferences 🎓</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-8">Customize your learning experience</p>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold mb-3 text-gray-900 dark:text-white">Learning Style</label>
                  <div className="grid grid-cols-2 gap-3">
                    {LEARNING_STYLES.map(style => (
                      <button
                        key={style.id}
                        onClick={() => setFormData(prev => ({ ...prev, learningStyle: style.id }))}
                        className={`p-4 rounded-lg text-left transition-all border-2 ${
                          formData.learningStyle === style.id
                            ? 'border-blue-600 bg-blue-50 dark:bg-blue-900'
                            : 'border-gray-200 dark:border-gray-700 hover:border-blue-300'
                        }`}
                      >
                        <span className="text-2xl">{style.icon}</span>
                        <p className="font-semibold text-gray-900 dark:text-white text-sm">{style.name}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-3 text-gray-900 dark:text-white">Weak Areas (Optional)</label>
                  <input
                    type="text"
                    name="weakAreas"
                    value={formData.weakAreas}
                    onChange={handleInputChange}
                    placeholder="e.g., Data Structures, System Design"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">Separate multiple areas with commas</p>
                </div>

                <div>
                  <button
                    onClick={() => setShowFileUpload(!showFileUpload)}
                    className="w-full p-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg hover:border-blue-500 transition-colors text-center"
                  >
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">📎 Upload Resources (Optional)</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">PDF links or study materials</p>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-4 mt-12">
            <button
              onClick={handlePrevious}
              disabled={step === 1}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                step === 1
                  ? 'opacity-50 cursor-not-allowed'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-300'
              }`}
            >
              <ArrowLeft size={18} />
              Previous
            </button>

            <button
              onClick={step === 5 ? handleSubmit : handleNext}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all"
            >
              {step === 5 ? 'Create Roadmap' : 'Next'}
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
