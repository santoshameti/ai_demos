import React, { useState, useEffect } from 'react';
import { BrainCircuit, Brain, Database, TestTube2, GitCompareArrows, Play, CheckCircle2, FileJson, Bot } from 'lucide-react';

const FineTuningDemo = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(null); // 'data', 'training', 'complete'
  const [baseModelOutput, setBaseModelOutput] = useState('');
  const [fineTunedModelOutput, setFineTunedModelOutput] = useState('');

  const scenarios = {
    persona: {
      id: 'persona',
      title: 'Adopt a Sarcastic Persona',
      icon: Bot,
      description: 'Fine-tune the model to respond with witty sarcasm instead of generic helpfulness.',
      baseModelName: 'LLM-Generalist',
      fineTunedModelName: 'LLM-SarcasticBot',
      testPrompt: "What's the secret to success?",
      baseModelResponse: "The secret to success involves a combination of hard work, perseverance, continuous learning, and setting clear goals. Staying focused and resilient in the face of challenges is also crucial.",
      fineTunedModelResponse: "Oh, the *secret*? Just inherit a fortune or invent a time machine. Failing that, I suppose you could try that 'hard work' thing I've heard rumors about. Sounds dreadful.",
      fineTuningData: [
        { prompt: "I'm feeling down today.", completion: "How tragic. The universe is surely weeping for you. Or maybe that's just the rain." },
        { prompt: "Can you help me with my homework?", completion: "I'd love to. It's always been my life's ambition to do 8th-grade algebra again." },
        { prompt: "What do you think of my new idea?", completion: "It's... an idea. Certainly one of the ideas of all time. Groundbreaking, really." },
        { prompt: "Is this a good investment?", completion: "Absolutely, if your goal is to have less money. I'm not a financial advisor, by the way." }
      ]
    },
    json: {
      id: 'json',
      title: 'Learn a Specific Format (JSON)',
      icon: FileJson,
      description: 'Fine-tune the model to reliably output structured JSON based on unstructured text.',
      baseModelName: 'LLM-Generalist',
      fineTunedModelName: 'LLM-JsonExtractor',
      testPrompt: "Extract info: User is John Doe, his email is john@example.com and he is 30 years old.",
      baseModelResponse: "Certainly, here is the extracted information:\n- Name: John Doe\n- Email: john@example.com\n- Age: 30",
      fineTunedModelResponse: `{
  "user": {
    "name": "John Doe",
    "contact": {
      "email": "john@example.com"
    },
    "age": 30
  }
}`,
      fineTuningData: [
        { prompt: "User is Jane Smith, jane.s@web.com, age 25.", completion: `{ "user": { "name": "Jane Smith", "contact": { "email": "jane.s@web.com" }, "age": 25 } }` },
        { prompt: "Info: Mike Ross, 42, mike.ross@legal.net", completion: `{ "user": { "name": "Mike Ross", "contact": { "email": "mike.ross@legal.net" }, "age": 42 } }` },
        { prompt: "Extract: Name is Sarah Connor, she's 35, mail is sarah.c@skynet.com.", completion: `{ "user": { "name": "Sarah Connor", "contact": { "email": "sarah.c@skynet.com" }, "age": 35 } }` },
        { prompt: "Peter Pan, pp@neverland.org, 12 years old", completion: `{ "user": { "name": "Peter Pan", "contact": { "email": "pp@neverland.org" }, "age": 12 } }` }
      ]
    }
  };

  const [selectedScenario, setSelectedScenario] = useState(scenarios.persona);

  const resetDemo = () => {
    setIsRunning(false);
    setProgress(0);
    setCurrentStep(null);
    setBaseModelOutput('');
    setFineTunedModelOutput('');
  };

  const typeWriterEffect = (setter, text, duration) => {
    let i = 0;
    setter('');
    const interval = setInterval(() => {
      if (i < text.length) {
        setter(prev => prev + text.charAt(i));
        i++;
      } else {
        clearInterval(interval);
      }
    }, duration / text.length);
  };

  const runDemo = async () => {
    resetDemo();
    setIsRunning(true);

    // Step 1: Highlight the training data
    setCurrentStep('data');
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Step 2: Run the training process
    setCurrentStep('training');
    const trainingDuration = 4000;
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1;
      });
    }, (trainingDuration / 100) - 5);
    await new Promise(resolve => setTimeout(resolve, trainingDuration));

    // Step 3: Show completion and comparison
    setCurrentStep('complete');
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Step 4: Populate the outputs
    typeWriterEffect(setBaseModelOutput, selectedScenario.baseModelResponse, 1500);
    await new Promise(resolve => setTimeout(resolve, 500));
    typeWriterEffect(setFineTunedModelOutput, selectedScenario.fineTunedModelResponse, 1500);

    setIsRunning(false);
  };
  
  useEffect(() => {
    resetDemo();
  }, [selectedScenario]);


  return (
    <div className="max-w-7xl mx-auto p-6 bg-gray-900 text-white min-h-screen font-sans">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold text-gray-100 mb-4">The Fine-Tuning Process Explained</h1>
        <p className="text-lg text-gray-400 mb-6">
          Visually understand how a general-purpose AI model is specialized for a specific task.
        </p>
        
        <div className="flex justify-center gap-4 mb-6">
          {Object.values(scenarios).map(scenario => (
            <button
              key={scenario.id}
              onClick={() => setSelectedScenario(scenario)}
              className={`px-6 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center gap-2 ${
                selectedScenario.id === scenario.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              <scenario.icon className="w-5 h-5" />
              {scenario.title}
            </button>
          ))}
        </div>

        <button
          onClick={runDemo}
          disabled={isRunning}
          className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 mx-auto"
        >
          <Play className="w-5 h-5" />
          {isRunning ? 'Fine-Tuning in Progress...' : 'Start Demo'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Column: The Process Flow */}
        <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-100 flex items-center gap-2"><BrainCircuit className="w-6 h-6 text-blue-400"/>The Fine-Tuning Workflow</h2>
            
            {/* 1. Base Model */}
            <div className={`p-4 rounded-lg border-2 transition-all duration-500 ${currentStep ? 'border-blue-500 bg-gray-800' : 'border-gray-700 bg-gray-800/50'}`}>
                <div className="flex items-center gap-3">
                    <div className="bg-blue-500 p-3 rounded-lg"><Brain className="w-6 h-6"/></div>
                    <div>
                        <h3 className="font-bold text-lg">1. Start with a Base Model</h3>
                        <p className="text-sm text-gray-400">A powerful, general-purpose model with broad knowledge.</p>
                        <span className="text-xs font-mono bg-gray-700 px-2 py-1 rounded mt-1 inline-block">{selectedScenario.baseModelName}</span>
                    </div>
                </div>
            </div>

            <div className="pl-8 text-2xl text-center text-gray-500">↓</div>

            {/* 2. Fine-Tuning Data */}
            <div className={`p-4 rounded-lg border-2 transition-all duration-500 ${currentStep === 'data' || currentStep === 'training' || currentStep === 'complete' ? 'border-yellow-500 bg-gray-800' : 'border-gray-700 bg-gray-800/50'}`}>
                 <div className="flex items-center gap-3 mb-3">
                    <div className="bg-yellow-500 p-3 rounded-lg"><Database className="w-6 h-6"/></div>
                    <div>
                        <h3 className="font-bold text-lg">2. Prepare High-Quality Training Data</h3>
                        <p className="text-sm text-gray-400">Provide examples of the desired input/output behavior.</p>
                    </div>
                </div>
                <div className="space-y-2 max-h-36 overflow-y-auto bg-gray-900 p-2 rounded">
                  {selectedScenario.fineTuningData.map((item, index) => (
                    <div key={index} className="text-xs p-2 bg-gray-700/50 rounded-md">
                      <p><span className="font-bold text-yellow-300">Prompt:</span> {item.prompt}</p>
                      <p><span className="font-bold text-green-300">Completion:</span> {item.completion}</p>
                    </div>
                  ))}
                </div>
            </div>

            <div className="pl-8 text-2xl text-center text-gray-500">↓</div>

            {/* 3. Fine-Tuning Job */}
             <div className={`p-4 rounded-lg border-2 transition-all duration-500 ${currentStep === 'training' || currentStep === 'complete' ? 'border-red-500 bg-gray-800' : 'border-gray-700 bg-gray-800/50'}`}>
                <div className="flex items-center gap-3">
                    <div className="bg-red-500 p-3 rounded-lg"><TestTube2 className="w-6 h-6"/></div>
                    <div>
                        <h3 className="font-bold text-lg">3. Run the Fine-Tuning Process</h3>
                        <p className="text-sm text-gray-400">The model learns patterns from the examples, adjusting its weights.</p>
                    </div>
                </div>
                 { (currentStep === 'training' || currentStep === 'complete') && (
                  <div className="mt-4">
                      <div className="flex justify-between text-xs mb-1">
                          <span>Training Progress</span>
                          <span>{progress}%</span>
                      </div>
                      <div className="w-full bg-gray-600 rounded-full h-2.5">
                          <div className="bg-red-500 h-2.5 rounded-full" style={{ width: `${progress}%`, transition: 'width 0.1s' }}></div>
                      </div>
                  </div>
                 )}
            </div>

            <div className="pl-8 text-2xl text-center text-gray-500">↓</div>

            {/* 4. Fine-Tuned Model */}
            <div className={`p-4 rounded-lg border-2 transition-all duration-500 ${currentStep === 'complete' ? 'border-green-500 bg-gray-800' : 'border-gray-700 bg-gray-800/50'}`}>
                <div className="flex items-center gap-3">
                    <div className="bg-green-500 p-3 rounded-lg"><CheckCircle2 className="w-6 h-6"/></div>
                    <div>
                        <h3 className="font-bold text-lg">4. Get a Specialized, Fine-Tuned Model</h3>
                        <p className="text-sm text-gray-400">A new model, optimized for your specific task.</p>
                        <span className="text-xs font-mono bg-gray-700 px-2 py-1 rounded mt-1 inline-block">{selectedScenario.fineTunedModelName}</span>
                    </div>
                </div>
            </div>
        </div>

        {/* Right Column: Comparison */}
        <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-100 flex items-center gap-2"><GitCompareArrows className="w-6 h-6 text-purple-400"/>Result Comparison</h2>
            <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
                <p className="text-sm text-gray-400 mb-1">Test Prompt:</p>
                <p className="font-medium text-gray-200">{selectedScenario.testPrompt}</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Base Model Output */}
              <div className="flex flex-col">
                <h3 className="font-bold text-center mb-2">Base Model Output</h3>
                <div className={`p-4 rounded-lg bg-gray-800/50 border-2 transition-colors duration-500 h-full ${currentStep === 'complete' ? 'border-blue-500' : 'border-gray-700'}`}>
                    <div className="whitespace-pre-wrap text-sm text-gray-300 min-h-[150px]">{baseModelOutput}</div>
                </div>
              </div>

              {/* Fine-Tuned Model Output */}
              <div className="flex flex-col">
                <h3 className="font-bold text-center mb-2">Fine-Tuned Model Output</h3>
                <div className={`p-4 rounded-lg bg-gray-800/50 border-2 transition-colors duration-500 h-full ${currentStep === 'complete' ? 'border-green-500' : 'border-gray-700'}`}>
                    <div className="whitespace-pre-wrap text-sm text-green-300 min-h-[150px]">{fineTunedModelOutput}</div>
                </div>
              </div>
            </div>
             <div className="p-4 mt-4 rounded-lg bg-green-900/50 border border-green-700 text-center">
                <h3 className="font-bold text-green-300">Why does this matter?</h3>
                <p className="text-sm text-green-400">Fine-tuning leads to higher accuracy, better reliability, and adherence to specific formats or personas, which is crucial for production applications.</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default FineTuningDemo;
