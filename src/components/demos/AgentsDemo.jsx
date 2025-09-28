import React, { useState, useEffect } from 'react';
import { MessageSquare, Zap, Brain, Clock, Database, Search, Calculator, Globe } from 'lucide-react';

const AgentsDemo = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [messages, setMessages] = useState([]);
  const [traceSteps, setTraceSteps] = useState([]);
  const [totalTokens, setTotalTokens] = useState(0);
  const [totalLatency, setTotalLatency] = useState(0);
  const [totalCost, setTotalCost] = useState(0);

  // Predefined conversation scenarios
  const scenarios = [
    {
      id: 'weather-stock',
      title: 'Weather & Stock Analysis',
      userMessage: "What's the weather like in San Francisco and how is Apple stock performing today?",
      steps: [
        {
          type: 'thinking',
          content: 'User is asking for two pieces of information: weather in San Francisco and Apple stock performance. I need to break this down into separate tool calls.',
          duration: 800,
          inputTokens: 45,
          outputTokens: 0,
          cost: 0.0014
        },
        {
          type: 'tool_call',
          tool: 'weather_api',
          content: 'get_weather(location="San Francisco, CA")',
          duration: 1200,
          inputTokens: 0,
          outputTokens: 0,
          cost: 0,
          result: '{"temperature": 68, "condition": "Partly Cloudy", "humidity": 72, "wind": "8 mph NW"}'
        },
        {
          type: 'tool_call',
          tool: 'stock_api',
          content: 'get_stock_data(symbol="AAPL")',
          duration: 950,
          inputTokens: 0,
          outputTokens: 0,
          cost: 0,
          result: '{"price": 185.42, "change": "+2.31", "change_percent": "+1.26%", "volume": "52.3M", "recent_filings": "10-Q filed Sept 30, 2024", "analyst_rating": "Strong Buy (18 analysts)", "avg_target": "$195.50"}'
        },
        {
          type: 'thinking',
          content: 'Now I have both pieces of data. Let me synthesize this information into a comprehensive response.',
          duration: 600,
          inputTokens: 128,
          outputTokens: 0,
          cost: 0.004
        },
        {
          type: 'response',
          content: 'In San Francisco, it\'s currently 68°F and partly cloudy with 72% humidity and 8 mph northwest winds.\n\nFor Apple stock (AAPL), here\'s the current situation:\n📈 **Price**: $185.42 (+$2.31, +1.26%)\n📊 **Volume**: 52.3M shares traded\n📋 **Recent Filing**: 10-Q filed September 30, 2024\n⭐ **Analyst Rating**: Strong Buy from 18 analysts\n🎯 **Price Target**: $195.50 average\n\nApple is showing strong performance with solid analyst confidence!',
          duration: 900,
          inputTokens: 156,
          outputTokens: 87,
          cost: 0.0076
        }
      ]
    },
    {
      id: 'complex-research',
      title: 'Complex Research Task',
      userMessage: "I need to plan a business trip to Tokyo. Find flights, check the weather, and calculate the cost difference if I extend it by 2 days.",
      steps: [
        {
          type: 'thinking',
          content: 'The user wants to plan a Tokyo business trip but hasn\'t provided specific dates or departure airport. I need to ask for these details before I can search for flights and provide accurate planning.',
          duration: 900,
          inputTokens: 52,
          outputTokens: 0,
          cost: 0.0016
        },
        {
          type: 'response',
          content: 'I\'d be happy to help plan your Tokyo business trip! To find the best flights and provide accurate cost calculations, I need a few more details:\n\n• **Departure airport** - Which airport will you be flying from?\n• **Travel dates** - When do you want to depart and return?\n• **Preferred return date** - What\'s your baseline trip length before the 2-day extension?\n\nOnce I have these details, I can search flights, check Tokyo weather, and calculate extension costs for you!',
          duration: 800,
          inputTokens: 72,
          outputTokens: 95,
          cost: 0.0052,
          isIntermediate: true,
          followUpMessage: "Thanks! I want to fly from SFO, departing October 15th and returning October 22nd as my baseline trip."
        },
        {
          type: 'thinking',
          content: 'User has now provided: departure from SFO, Oct 15-22 baseline trip. I can proceed with the multi-step planning: 1) Find flights SFO to Tokyo, 2) Check Tokyo weather, 3) Calculate cost differences for Oct 24 return.',
          duration: 1100,
          inputTokens: 67,
          outputTokens: 0,
          cost: 0.0021
        },
        {
          type: 'tool_call',
          tool: 'flight_api',
          content: 'search_flights(origin="SFO", destination="NRT", departure_date="2024-10-15", return_date="2024-10-22")',
          duration: 2100,
          inputTokens: 0,
          outputTokens: 0,
          cost: 0,
          result: '{"outbound": {"price": 1248, "airline": "United", "duration": "11h 30m"}, "return": {"price": 1248, "duration": "10h 45m"}, "total": 2496}'
        },
        {
          type: 'tool_call',
          tool: 'weather_api',
          content: 'get_weather_forecast(location="Tokyo, Japan", days=7)',
          duration: 1400,
          inputTokens: 0,
          outputTokens: 0,
          cost: 0,
          result: '{"forecast": [{"day": "Oct 15", "high": 72, "low": 58, "condition": "Sunny"}, {"day": "Oct 16", "high": 69, "low": 55, "condition": "Cloudy"}]}'
        },
        {
          type: 'thinking',
          content: 'I have baseline flight and weather data. Now I need to check extended stay costs by searching for flights with Oct 24 return date.',
          duration: 750,
          inputTokens: 185,
          outputTokens: 0,
          cost: 0.0058
        },
        {
          type: 'tool_call',
          tool: 'flight_api',
          content: 'search_flights(origin="SFO", destination="NRT", departure_date="2024-10-15", return_date="2024-10-24")',
          duration: 1900,
          inputTokens: 0,
          outputTokens: 0,
          cost: 0,
          result: '{"total": 2678, "difference": 182}'
        },
        {
          type: 'tool_call',
          tool: 'calculator',
          content: 'calculate_daily_cost(extra_days=2, flight_difference=182)',
          duration: 300,
          inputTokens: 0,
          outputTokens: 0,
          cost: 0,
          result: '{"daily_flight_cost": 91, "estimated_hotel_per_day": 150, "total_extra_cost": 482}'
        },
        {
          type: 'thinking',
          content: 'Perfect! I now have all the information needed to provide a comprehensive travel plan with cost analysis.',
          duration: 650,
          inputTokens: 248,
          outputTokens: 0,
          cost: 0.0078
        },
        {
          type: 'response',
          content: 'Here\'s your complete Tokyo business trip plan:\n\n✈️ **Flights (SFO → NRT):** $2,496 total (Oct 15-22)\n🌤️ **Weather:** Pleasant fall weather, 72°F high, mostly sunny\n💰 **2-Day Extension Cost:** Additional $482 ($182 flight change + ~$300 hotel)\n\nThe extension would cost about $241 per extra day. Tokyo weather looks great for your visit!',
          duration: 1200,
          inputTokens: 278,
          outputTokens: 112,
          cost: 0.0136
        }
      ]
    }
  ];

  const [selectedScenario, setSelectedScenario] = useState(scenarios[0]);

  const tools = {
    weather_api: { icon: Globe, color: 'bg-blue-500', name: 'Weather API' },
    stock_api: { icon: Database, color: 'bg-green-500', name: 'Stock API' },
    flight_api: { icon: Search, color: 'bg-purple-500', name: 'Flight Search' },
    calculator: { icon: Calculator, color: 'bg-orange-500', name: 'Calculator' }
  };

  const resetDemo = () => {
    setCurrentStep(0);
    setIsRunning(false);
    setMessages([]);
    setTraceSteps([]);
    setTotalTokens(0);
    setTotalLatency(0);
    setTotalCost(0);
  };

  const runDemo = async () => {
    resetDemo();
    setIsRunning(true);
    
    // Add user message
    setMessages([{
      type: 'user',
      content: selectedScenario.userMessage,
      timestamp: new Date().toLocaleTimeString()
    }]);

    let tokens = 0;
    let cost = 0;
    let latency = 0;
    let traces = [];

    for (let i = 0; i < selectedScenario.steps.length; i++) {
      const step = selectedScenario.steps[i];
      
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setCurrentStep(i + 1);
      
      // Add to trace
      const traceItem = {
        id: i,
        type: step.type,
        content: step.content,
        tool: step.tool,
        duration: step.duration,
        inputTokens: step.inputTokens || 0,
        outputTokens: step.outputTokens || 0,
        cost: step.cost || 0,
        result: step.result,
        timestamp: Date.now()
      };
      
      traces.push(traceItem);
      setTraceSteps([...traces]);
      
      tokens += (step.inputTokens || 0) + (step.outputTokens || 0);
      cost += step.cost || 0;
      latency += step.duration;
      
      setTotalTokens(tokens);
      setTotalLatency(latency);
      setTotalCost(cost);
      
      // For multi-turn scenarios, add intermediate responses
      if (step.type === 'response' && step.isIntermediate) {
        setMessages(prev => [...prev, {
          type: 'assistant',
          content: step.content,
          timestamp: new Date().toLocaleTimeString()
        }]);
        
        // Add follow-up user message after a delay
        await new Promise(resolve => setTimeout(resolve, 1500));
        setMessages(prev => [...prev, {
          type: 'user',
          content: step.followUpMessage,
          timestamp: new Date().toLocaleTimeString()
        }]);
      }
      
      // Simulate step duration
      await new Promise(resolve => setTimeout(resolve, Math.min(step.duration, 2000)));
    }

    // Add final response
    const finalStep = selectedScenario.steps[selectedScenario.steps.length - 1];
    if (finalStep.type === 'response' && !finalStep.isIntermediate) {
      setMessages(prev => [...prev, {
        type: 'assistant',
        content: finalStep.content,
        timestamp: new Date().toLocaleTimeString()
      }]);
    }

    // Update final cost
    const finalCost = cost.toFixed(4);
    document.querySelector('.total-cost')?.textContent || (window.finalCost = finalCost);

    setIsRunning(false);
  };

  const getStepIcon = (type) => {
    switch (type) {
      case 'thinking': return Brain;
      case 'tool_call': return Zap;
      case 'response': return MessageSquare;
      default: return MessageSquare;
    }
  };

  const getStepColor = (type, tool) => {
    if (type === 'tool_call' && tool && tools[tool]) {
      return tools[tool].color;
    }
    switch (type) {
      case 'thinking': return 'bg-yellow-500';
      case 'response': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6 bg-gray-50 min-h-screen">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">AI Agent Interactive Demo</h1>
        <p className="text-lg text-gray-600 mb-6">
          Watch how AI agents orchestrate LLM reasoning with tool calls to solve complex tasks
        </p>
        
        {/* Scenario Selection */}
        <div className="flex justify-center gap-4 mb-6">
          {scenarios.map(scenario => (
            <button
              key={scenario.id}
              onClick={() => {
                setSelectedScenario(scenario);
                resetDemo();
              }}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedScenario.id === scenario.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {scenario.title}
            </button>
          ))}
        </div>

        <button
          onClick={runDemo}
          disabled={isRunning}
          className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isRunning ? 'Running Demo...' : 'Start Agent Demo'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chat Interface */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <MessageSquare className="w-5 h-5" />
              Agent Chat
            </h2>
            
            <div className="space-y-4 min-h-[400px]">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`p-3 rounded-lg ${
                    message.type === 'user'
                      ? 'bg-blue-100 ml-4'
                      : 'bg-gray-100 mr-4'
                  }`}
                >
                  <div className="flex justify-between items-start mb-1">
                    <span className="font-medium capitalize">{message.type}</span>
                    <span className="text-xs text-gray-500">{message.timestamp}</span>
                  </div>
                  <div className="whitespace-pre-wrap">{message.content}</div>
                </div>
              ))}
              
              {isRunning && (
                <div className="bg-gray-100 mr-4 p-3 rounded-lg">
                  <div className="flex items-center gap-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-blue-600 border-t-transparent"></div>
                    <span className="text-sm text-gray-600">
                      {currentStep === 0 && "🚀 Starting analysis..."}
                      {currentStep >= 1 && selectedScenario.steps[currentStep - 1] && (() => {
                        const step = selectedScenario.steps[currentStep - 1];
                        if (step.type === 'thinking') return "🧠 Calling LLM for reasoning...";
                        if (step.type === 'tool_call') return `🔧 Calling ${tools[step.tool]?.name}...`;
                        if (step.type === 'response' && !step.isIntermediate) return "📝 Generating final response...";
                        if (step.type === 'response' && step.isIntermediate) return "📝 Generating response...";
                        return "Processing...";
                      })()}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Stats */}
            <div className="mt-6 pt-4 border-t border-gray-200">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium">Total Tokens:</span> {totalTokens}
                </div>
                <div>
                  <span className="font-medium">Total Latency:</span> {totalLatency}ms
                </div>
                <div>
                  <span className="font-medium">Total Cost:</span> ${totalCost.toFixed(4)}
                </div>
                <div>
                  <span className="font-medium">Avg $/1K tokens:</span> ${totalTokens > 0 ? ((totalCost / totalTokens) * 1000).toFixed(3) : '0.000'}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Agent Orchestration View */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Brain className="w-5 h-5" />
              Agent Process
            </h2>

            <div className="space-y-3 min-h-[400px]">
              {selectedScenario.steps.map((step, index) => {
                const StepIcon = getStepIcon(step.type);
                const isActive = currentStep > index;
                const isCurrent = currentStep === index + 1;

                return (
                  <div
                    key={index}
                    className={`p-3 rounded-lg border-l-4 transition-all duration-500 ${
                      isActive
                        ? 'bg-green-50 border-green-500 opacity-100'
                        : isCurrent
                        ? 'bg-blue-50 border-blue-500 opacity-100'
                        : 'bg-gray-50 border-gray-300 opacity-50'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`p-2 rounded-full ${getStepColor(step.type, step.tool)} ${
                        isActive || isCurrent ? 'text-white' : 'text-gray-400'
                      }`}>
                        <StepIcon className="w-4 h-4" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-sm capitalize">
                            {step.type.replace('_', ' ')}
                            {step.tool && ` (${tools[step.tool]?.name})`}
                          </span>
                          {(isActive || isCurrent) && (
                            <Clock className="w-3 h-3 text-gray-500" />
                          )}
                        </div>
                        <p className="text-sm text-gray-700">{step.content}</p>
                        {step.result && isActive && (
                          <div className="mt-2 p-2 bg-gray-100 rounded text-xs font-mono text-gray-600">
                            {step.result}
                          </div>
                        )}
                        <div className="flex justify-between items-center mt-2 text-xs text-gray-500">
                          <span>{step.duration}ms</span>
                          {(step.inputTokens > 0 || step.outputTokens > 0) && (
                            <div className="flex gap-1">
                              <span>In:{step.inputTokens}</span>
                              <span>Out:{step.outputTokens}</span>
                              <span>${step.cost?.toFixed(4)}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Visual Trace */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5" />
              Execution Trace
            </h2>

            <div className="space-y-2 min-h-[400px]">
              {traceSteps.map((trace, index) => (
                <div
                  key={trace.id}
                  className="animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={`p-2 rounded ${getStepColor(trace.type, trace.tool)} text-white text-xs font-medium mb-1`}>
                    {trace.type === 'tool_call' ? `🔧 ${tools[trace.tool]?.name}` : 
                     trace.type === 'thinking' ? '🧠 Reasoning' : '💬 Response'}
                  </div>
                  <div className="bg-gray-100 p-2 rounded text-xs">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-medium">Duration: {trace.duration}ms</span>
                      {(trace.inputTokens > 0 || trace.outputTokens > 0) && (
                        <div className="flex gap-2">
                          <span>In: {trace.inputTokens}</span>
                          <span>Out: {trace.outputTokens}</span>
                          <span className="font-medium">${trace.cost.toFixed(4)}</span>
                        </div>
                      )}
                    </div>
                    <div className="w-full bg-gray-300 rounded-full h-1">
                      <div
                        className={`h-1 rounded-full ${getStepColor(trace.type, trace.tool)}`}
                        style={{ width: `${Math.min((trace.duration / 2500) * 100, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Tool Registry */}
      <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-xl font-bold mb-4">Available Tools (Mock MCP)</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Object.entries(tools).map(([key, tool]) => {
            const Icon = tool.icon;
            return (
              <div key={key} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <div className={`p-2 rounded-full ${tool.color} text-white`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-medium text-sm">{tool.name}</div>
                  <div className="text-xs text-gray-500 capitalize">{key.replace('_', ' ')}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default AgentsDemo;
