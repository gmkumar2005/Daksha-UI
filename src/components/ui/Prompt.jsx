import React, { useState, useRef, useEffect } from 'react';
import { PaperAirplaneIcon, PlusIcon } from '@heroicons/react/24/outline';

const FloatingPlaceholder = ({ placeholder }) => {
  const [showCaret, setShowCaret] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowCaret((prev) => !prev);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-y-0 left-0 flex items-center px-4 pointer-events-none">
      <span className="text-gray-400">
        {placeholder}
        <span className={`inline-block transition-opacity duration-150 ${showCaret ? 'opacity-100' : 'opacity-0'}`}>
          |
        </span>
      </span>
    </div>
  );
};

const ActionButton = ({ icon: Icon, text }) => (
  <button className="flex flex-col items-center justify-center p-2 text-sm text-gray-500 rounded-lg hover:bg-gray-100">
    <Icon className="w-6 h-6" />
    <span>{text}</span>
  </button>
);

const Prompt = ({ placeholder = 'Message ChatGPT' }) => {
  const [value, setValue] = useState('');
  const textareaRef = useRef(null);

  const adjustTextareaHeight = () => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${textarea.scrollHeight}px`;
    }
  };

  const handleInputChange = (e) => {
    setValue(e.target.value);
    adjustTextareaHeight();
  };

  useEffect(() => {
    adjustTextareaHeight();
  }, [value]);

  return (
    <div className="fixed inset-x-0 bottom-0 flex flex-col items-center w-full p-4 mx-auto bg-white border-t border-gray-200 shadow-md md:w-3/4 lg:w-1/2">
      {/* Action Buttons Row */}
      <div className="flex justify-around w-full mb-4 md:hidden">
        <ActionButton icon={PlusIcon} text="Attach" />
      </div>

      {/* Textarea Container */}
      <div className="relative w-full overflow-hidden bg-gray-100 border border-gray-300 rounded-lg shadow-sm">
        {value === '' && <FloatingPlaceholder placeholder={placeholder} />}
        <textarea
          ref={textareaRef}
          value={value}
          onChange={handleInputChange}
          className="w-full p-4 pr-16 leading-relaxed text-gray-800 bg-transparent resize-none focus:outline-none"
          rows="1"
          style={{ minHeight: '52px', overflow: 'hidden' }}
        />
        <div className="absolute bottom-0 right-0 flex items-center p-2">
          <button
            className={`p-2 rounded-full ${value.trim() ? 'bg-blue-500 text-white' : 'bg-gray-300 text-gray-500'}`}
            disabled={!value.trim()}
          >
            <PaperAirplaneIcon className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Prompt;
