import React, { useState, useEffect } from 'react';
import { MessageSquare, Zap, Brain, Clock, Database, Search, Calculator, Globe, Users, ArrowRight, Network, Calendar } from 'lucide-react';

const MultiAgentDemo = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [messages, setMessages] = useState([]);
  const [traceSteps, setTraceSteps] = useState([]);
  const [totalTokens, setTotalTokens] = useState(0);
  const [totalLatency, setTotalLatency] = useState(0);
  const [totalCost, setTotalCost] = useState(0);
  const [activeAgent, setActiveAgent] = useState(null);

  // Define specialized agents
  const agents = {
    orchestrator: { 
      name: 'Orchestrator Agent', 
      icon: Network, 
      color: 'bg-purple-600', 
      role: 'Task decomposition & coordination',
      description: 'Breaks down complex requests and routes to specialized agents'
    },
    research: { 
      name: 'Research Agent', 
      icon: Search, 
      color: 'bg-blue-600', 
      role: 'Information gathering',
      description: 'Searches web, APIs, databases for relevant information'
    },
    analysis: { 
      name: 'Analysis Agent', 
      icon: Calculator, 
      color: 'bg-green-600', 
      role: 'Data processing & calculations',
      description: 'Performs complex calculations, statistical analysis, comparisons'
    },
    planning: { 
      name: 'Planning Agent', 
      icon: Calendar, 
      color: 'bg-orange-600', 
      role: 'Strategic planning & optimization',
      description: 'Creates optimized plans, schedules, recommendations'
    },
    synthesis: { 
      name: 'Synthesis Agent', 
      icon: Brain, 
      color: 'bg-indigo-600', 
      role: 'Report generation & summarization',
      description: 'Combines findings into comprehensive, actionable reports'
    }
  };

  // Multi-agent scenarios
  const scenarios = [
    {
      id: 'market-analysis',
      title: 'Market Entry Analysis',
      userMessage: "Should my SaaS startup expand to the European market? I need a comprehensive analysis including market size, competition, legal requirements, and financial projections.",
      steps: [
        {
          type: 'agent_thinking',
          agent: 'orchestrator',
          content: 'Complex market entry analysis request. I need to coordinate multiple specialized agents: Research (market data), Analysis (financial projections), Planning (strategy), and Synthesis (final report).',
          duration: 1200,
          inputTokens: 85,
          outputTokens: 0,
          cost: 0.0027
        },
        {
          type: 'agent_delegation',
          agent: 'orchestrator',
          content: 'Delegating market research to Research Agent: European SaaS market size, growth rates, key players.',
          duration: 400,
          inputTokens: 45,
          outputTokens: 32,
          cost: 0.0024
        },
        {
          type: 'agent_thinking',
          agent: 'research',
          content: 'Starting comprehensive European SaaS market research. Need to gather market size, growth projections, competitive landscape data.',
          duration: 800,
          inputTokens: 67,
          outputTokens: 0,
          cost: 0.0021
        },
        {
          type: 'tool_call',
          agent: 'research',
          tool: 'market_api',
          content: 'get_market_data(region="Europe", industry="SaaS", metrics=["size", "growth", "segments"])',
          duration: 2800,
          inputTokens: 0,
          outputTokens: 0,
          cost: 0,
          result: '{"market_size": "$45.2B", "growth_rate": "18.5%", "key_segments": ["B2B", "Enterprise", "SME"], "projected_2025": "$67.8B"}'
        },
        {
          type: 'tool_call',
          agent: 'research',
          tool: 'competitor_api',
          content: 'analyze_competition(region="Europe", industry="SaaS", analysis_type="comprehensive")',
          duration: 3200,
          inputTokens: 0,
          outputTokens: 0,
          cost: 0,
          result: '{"top_competitors": ["SAP", "Salesforce", "Microsoft"], "market_concentration": "Medium", "barriers_to_entry": "Moderate", "avg_customer_acquisition_cost": "$1,200"}'
        },
        {
          type: 'agent_response',
          agent: 'research',
          content: 'Research complete. European SaaS market is $45.2B with 18.5% growth. Competition is moderate with established players but room for innovation.',
          duration: 900,
          inputTokens: 156,
          outputTokens: 89,
          cost: 0.0079,
          isIntermediate: true,
          followUpMessage: "Great! Now I need financial projections and legal requirements analysis."
        },
        {
          type: 'agent_delegation',
          agent: 'orchestrator',
          content: 'Delegating to Analysis Agent for financial projections and Planning Agent for legal/regulatory requirements.',
          duration: 600,
          inputTokens: 52,
          outputTokens: 28,
          cost: 0.0025
        },
        {
          type: 'agent_thinking',
          agent: 'analysis',
          content: 'Creating financial projections for European market entry. Need to calculate revenue potential, costs, ROI based on research data.',
          duration: 1000,
          inputTokens: 145,
          outputTokens: 0,
          cost: 0.0046
        },
        {
          type: 'tool_call',
          agent: 'analysis',
          tool: 'financial_calculator',
          content: 'calculate_market_projections(market_size=45200000000, growth_rate=0.185, target_share=0.001)',
          duration: 800,
          inputTokens: 0,
          outputTokens: 0,
          cost: 0,
          result: '{"year1_revenue": "$452K", "year3_revenue": "$1.8M", "break_even": "18 months", "initial_investment": "$800K", "roi_3yr": "125%"}'
        },
        {
          type: 'agent_thinking',
          agent: 'planning',
          content: 'Researching legal and regulatory requirements for SaaS expansion to Europe, including GDPR, data residency, tax implications.',
          duration: 1100,
          inputTokens: 89,
          outputTokens: 0,
          cost: 0.0028
        },
        {
          type: 'tool_call',
          agent: 'planning',
          tool: 'legal_api',
          content: 'get_regulatory_requirements(region="EU", industry="SaaS", compliance_areas=["data", "tax", "employment"])',
          duration: 2400,
          inputTokens: 0,
          outputTokens: 0,
          cost: 0,
          result: '{"gdpr_compliance": "Mandatory", "data_residency": "Required", "vat_registration": "Threshold €10K", "estimated_compliance_cost": "$50K-120K"}'
        },
        {
          type: 'agent_thinking',
          agent: 'synthesis',
          content: 'Combining all agent findings into comprehensive market entry recommendation. Analyzing trade-offs and providing strategic guidance.',
          duration: 1400,
          inputTokens: 287,
          outputTokens: 0,
          cost: 0.009
        },
        {
          type: 'agent_response',
          agent: 'synthesis',
          content: '## European Market Entry Analysis\n\n### 🎯 **Recommendation: PROCEED with European expansion**\n\n### 📊 **Market Opportunity**\n• Market Size: €45.2B (growing 18.5% annually)\n• 3-year Revenue Projection: €1.8M\n• Break-even: 18 months\n• ROI: 125% over 3 years\n\n### 🏛️ **Regulatory Requirements**\n• GDPR compliance mandatory\n• Data residency required\n• VAT registration at €10K threshold\n• Compliance costs: €50K-120K\n\n### 🚀 **Strategic Recommendation**\n**Phase 1**: Ireland setup (English-speaking, favorable tax)\n**Phase 2**: DACH expansion (Germany focus)\n**Phase 3**: France & Benelux markets\n\n**Total Investment Needed**: €800K + €85K compliance\n**Expected Break-even**: 18 months\n**Strong market fundamentals support expansion**',
          duration: 1800,
          inputTokens: 334,
          outputTokens: 198,
          cost: 0.0164
        }
      ]
    },
    {
      id: 'incident-response',
      title: 'Critical System Incident',
      userMessage: "Our main API is down (500 errors), customer complaints are flooding in, and it's affecting 60% of our users. I need immediate analysis and action plan.",
      steps: [
        {
          type: 'agent_thinking',
          agent: 'orchestrator',
          content: 'CRITICAL INCIDENT: API outage affecting 60% of users. Need immediate parallel response: Research (root cause), Analysis (impact assessment), Planning (recovery strategy).',
          duration: 800,
          inputTokens: 73,
          outputTokens: 0,
          cost: 0.0023
        },
        {
          type: 'agent_delegation',
          agent: 'orchestrator',
          content: 'URGENT: Deploying Research Agent for system diagnostics and Analysis Agent for impact assessment simultaneously.',
          duration: 300,
          inputTokens: 38,
          outputTokens: 24,
          cost: 0.0019
        },
        {
          type: 'agent_thinking',
          agent: 'research',
          content: 'Investigating API failure. Checking system logs, database connections, third-party services, and infrastructure status.',
          duration: 600,
          inputTokens: 45,
          outputTokens: 0,
          cost: 0.0014
        },
        {
          type: 'tool_call',
          agent: 'research',
          tool: 'monitoring_api',
          content: 'get_system_status(severity="critical", timeframe="last_1hour", components=["api", "database", "cache"])',
          duration: 1200,
          inputTokens: 0,
          outputTokens: 0,
          cost: 0,
          result: '{"api_errors": "500 (Database timeout)", "database_cpu": "95%", "cache_status": "Degraded", "error_spike": "12:45 PM", "affected_endpoints": ["/users", "/payments"]}'
        },
        {
          type: 'agent_thinking',
          agent: 'analysis',
          content: 'Calculating business impact: user affected count, revenue impact, SLA breaches, customer satisfaction metrics.',
          duration: 700,
          inputTokens: 52,
          outputTokens: 0,
          cost: 0.0016
        },
        {
          type: 'tool_call',
          agent: 'analysis',
          tool: 'business_impact_calculator',
          content: 'calculate_outage_impact(affected_users=60, duration_minutes=15, avg_revenue_per_user=50)',
          duration: 400,
          inputTokens: 0,
          outputTokens: 0,
          cost: 0,
          result: '{"revenue_impact": "$2,400/hour", "sla_breach": "Yes", "customer_complaints": 47, "churn_risk": "Medium"}'
        },
        {
          type: 'agent_response',
          agent: 'research',
          content: 'ROOT CAUSE IDENTIFIED: Database CPU at 95% causing timeouts. Cache degraded. Error spike started 12:45 PM affecting /users and /payments endpoints.',
          duration: 500,
          inputTokens: 78,
          outputTokens: 45,
          cost: 0.0039,
          isIntermediate: true,
          followUpMessage: "Database is the bottleneck. What's the fastest recovery plan?"
        },
        {
          type: 'agent_delegation',
          agent: 'orchestrator',
          content: 'Escalating to Planning Agent for immediate recovery strategy based on root cause analysis.',
          duration: 250,
          inputTokens: 32,
          outputTokens: 18,
          cost: 0.0016
        },
        {
          type: 'agent_thinking',
          agent: 'planning',
          content: 'Creating immediate recovery plan: database scaling, cache restart, traffic routing. Prioritizing fastest resolution.',
          duration: 900,
          inputTokens: 67,
          outputTokens: 0,
          cost: 0.0021
        },
        {
          type: 'tool_call',
          agent: 'planning',
          tool: 'infrastructure_api',
          content: 'generate_recovery_plan(issue="database_bottleneck", priority="P0", constraints=["minimal_downtime"])',
          duration: 800,
          inputTokens: 0,
          outputTokens: 0,
          cost: 0,
          result: '{"immediate_actions": ["Scale DB replicas", "Restart cache cluster", "Enable read-only mode"], "eta_resolution": "8-12 minutes", "rollback_plan": "Available"}'
        },
        {
          type: 'agent_thinking',
          agent: 'synthesis',
          content: 'Synthesizing incident response plan with timeline, responsibilities, and communication strategy.',
          duration: 800,
          inputTokens: 156,
          outputTokens: 0,
          cost: 0.0049
        },
        {
          type: 'agent_response',
          agent: 'synthesis',
          content: '## 🚨 CRITICAL INCIDENT RESPONSE PLAN\n\n### ⚡ **IMMEDIATE ACTIONS (Next 5 min)**\n1. Scale database replicas (2 → 4 instances)\n2. Restart cache cluster\n3. Enable read-only mode for non-critical endpoints\n\n### 📊 **Current Impact**\n• **Revenue Loss**: $2,400/hour\n• **Users Affected**: 60% (47 complaints logged)\n• **SLA Status**: BREACHED\n• **ETA Resolution**: 8-12 minutes\n\n### 👥 **Action Items**\n• **DevOps**: Execute scaling immediately\n• **Customer Success**: Proactive outreach to enterprise clients\n• **Marketing**: Status page update\n\n### 📞 **Communication**\n• Status page updated\n• Enterprise customers notified\n• Internal stakeholders alerted\n\n**Rollback plan ready if needed. Monitoring recovery in real-time.**',
          duration: 1200,
          inputTokens: 189,
          outputTokens: 158,
          cost: 0.0108
        }
      ]
    }
  ];

  const [selectedScenario, setSelectedScenario] = useState(scenarios[0]);

  const tools = {
    market_api: { icon: Globe, color: 'bg-blue-500', name: 'Market Data API' },
    competitor_api: { icon: Search, color: 'bg-purple-500', name: 'Competitor Analysis' },
    financial_calculator: { icon: Calculator, color: 'bg-green-500', name: 'Financial Calculator' },
    legal_api: { icon: Database, color: 'bg-red-500', name: 'Legal Database' },
    monitoring_api: { icon: Zap, color: 'bg-yellow-500', name: 'System Monitor' },
    business_impact_calculator: { icon: Calculator, color: 'bg-orange-500', name: 'Impact Calculator' },
    infrastructure_api: { icon: Network, color: 'bg-indigo-500', name: 'Infrastructure API' }
  };

  const resetDemo = () => {
    setCurrentStep(0);
    setIsRunning(false);
    setMessages([]);
    setTraceSteps([]);
    setTotalTokens(0);
    setTotalLatency(0);
    setTotalCost(0);
    setActiveAgent(null);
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
      
      await new Promise(resolve => setTimeout(resolve, 600));
      
      setCurrentStep(i + 1);
      setActiveAgent(step.agent);
      
      // Add to trace
      const traceItem = {
        id: i,
        type: step.type,
        agent: step.agent,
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
      if (step.type === 'agent_response' && step.isIntermediate) {
        setMessages(prev => [...prev, {
          type: 'assistant',
          content: step.content,
          agent: step.agent,
          timestamp: new Date().toLocaleTimeString()
        }]);
        
        // Add follow-up user message after a delay
        await new Promise(resolve => setTimeout(resolve, 1800));
        setMessages(prev => [...prev, {
          type: 'user',
          content: step.followUpMessage,
          timestamp: new Date().toLocaleTimeString()
        }]);
      }
      
      // Simulate step duration
      await new Promise(resolve => setTimeout(resolve, Math.min(step.duration, 2200)));
    }

    // Add final response
    const finalStep = selectedScenario.steps[selectedScenario.steps.length - 1];
    if (finalStep.type === 'agent_response' && !finalStep.isIntermediate) {
      setMessages(prev => [...prev, {
        type: 'assistant',
        content: finalStep.content,
        agent: finalStep.agent,
        timestamp: new Date().toLocaleTimeString()
      }]);
    }

    setIsRunning(false);
    setActiveAgent(null);
  };

  const getStepIcon = (type) => {
    switch (type) {
      case 'agent_thinking': return Brain;
      case 'agent_delegation': return ArrowRight;
      case 'tool_call': return Zap;
      case 'agent_response': return MessageSquare;
      default: return MessageSquare;
    }
  };

  const getStepColor = (type, agent) => {
    if (agent && agents[agent]) {
      return agents[agent].color;
    }
    switch (type) {
      case 'agent_thinking': return 'bg-yellow-500';
      case 'agent_delegation': return 'bg-purple-500';
      case 'tool_call': return 'bg-blue-500';
      case 'agent_response': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6 bg-gray-50 min-h-screen">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Multi-Agent Architecture Demo</h1>
        <p className="text-lg text-gray-600 mb-6">
          See how specialized AI agents collaborate to solve complex business problems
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
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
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
          {isRunning ? 'Multi-Agent System Running...' : 'Start Multi-Agent Demo'}
        </button>
      </div>

      {/* Agent Status Panel */}
      <div className="mb-6 bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Users className="w-5 h-5" />
          Agent Network Status
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {Object.entries(agents).map(([key, agent]) => {
            const Icon = agent.icon;
            const isActive = activeAgent === key;
            return (
              <div
                key={key}
                className={`p-4 rounded-lg border-2 transition-all duration-300 ${
                  isActive
                    ? `${agent.color} text-white border-transparent shadow-lg scale-105`
                    : 'bg-gray-50 text-gray-700 border-gray-200'
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Icon className="w-5 h-5" />
                  <span className="font-medium text-sm">{agent.name}</span>
                </div>
                <div className="text-xs opacity-90">{agent.role}</div>
                {isActive && (
                  <div className="mt-2 flex items-center gap-1 text-xs">
                    <div className="animate-spin rounded-full h-3 w-3 border border-white border-t-transparent"></div>
                    <span>Active</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chat Interface */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <MessageSquare className="w-5 h-5" />
              Multi-Agent Chat
            </h2>
            
            <div className="space-y-4 min-h-[500px] max-h-[500px] overflow-y-auto">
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
                    <div className="flex items-center gap-2">
                      <span className="font-medium capitalize">{message.type}</span>
                      {message.agent && agents[message.agent] && (
                        <span className={`text-xs px-2 py-1 rounded ${agents[message.agent].color} text-white`}>
                          {agents[message.agent].name}
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-gray-500">{message.timestamp}</span>
                  </div>
                  <div className="whitespace-pre-wrap text-sm">{message.content}</div>
                </div>
              ))}
              
              {isRunning && (
                <div className="bg-gray-100 mr-4 p-3 rounded-lg">
                  <div className="flex items-center gap-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-blue-600 border-t-transparent"></div>
                    <span className="text-sm text-gray-600">
                      {currentStep === 0 && "🚀 Initializing multi-agent system..."}
                      {currentStep >= 1 && selectedScenario.steps[currentStep - 1] && (() => {
                        const step = selectedScenario.steps[currentStep - 1];
                        const agentName = agents[step.agent]?.name || 'Agent';
                        if (step.type === 'agent_thinking') return `🧠 ${agentName} analyzing...`;
                        if (step.type === 'agent_delegation') return `🔄 Orchestrator coordinating...`;
                        if (step.type === 'tool_call') return `🔧 ${agentName} using ${tools[step.tool]?.name}...`;
                        if (step.type === 'agent_response') return `📝 ${agentName} preparing response...`;
                        return `⚡ ${agentName} working...`;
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
                  <span className="font-medium">Agent Calls:</span> {traceSteps.filter(s => s.type.includes('agent')).length}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Agent Orchestration View */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Network className="w-5 h-5" />
              Agent Orchestration
            </h2>

            <div className="space-y-3 min-h-[500px] max-h-[500px] overflow-y-auto">
              {selectedScenario.steps.map((step, index) => {
                const StepIcon = getStepIcon(step.type);
                const isActive = currentStep > index;
                const isCurrent = currentStep === index + 1;
                const agentInfo = agents[step.agent];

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
                      <div className={`p-2 rounded-full ${getStepColor(step.type, step.agent)} ${
                        isActive || isCurrent ? 'text-white' : 'text-gray-400'
                      }`}>
                        <StepIcon className="w-4 h-4" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-sm">
                            {agentInfo?.name || 'Agent'}
                          </span>
                          <span className="text-xs bg-gray-200 px-2 py-1 rounded">
                            {step.type.replace('_', ' ')}
                          </span>
                          {step.tool && (
                            <span className="text-xs bg-blue-100 px-2 py-1 rounded">
                              {tools[step.tool]?.name}
                            </span>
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

        {/* Agent Communication Trace */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5" />
              Communication Trace
            </h2>

            <div className="space-y-2 min-h-[500px] max-h-[500px] overflow-y-auto">
              {traceSteps.map((trace, index) => (
                <div
                  key={trace.id}
                  className="animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={`p-2 rounded ${getStepColor(trace.type, trace.agent)} text-white text-xs font-medium mb-1 flex items-center gap-2`}>
                    {agents[trace.agent] && React.createElement(agents[trace.agent].icon, { className: "w-3 h-3" })}
                    <span>
                      {trace.type === 'agent_thinking' ? `🧠 ${agents[trace.agent]?.name} Reasoning` : 
                       trace.type === 'agent_delegation' ? '🔄 Agent Handoff' :
                       trace.type === 'tool_call' ? `🔧 ${tools[trace.tool]?.name}` : 
                       trace.type === 'agent_response' ? `💬 ${agents[trace.agent]?.name} Response` : 'Processing'}
                    </span>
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
                    <div className="w-full bg-gray-300 rounded-full h-1 mb-1">
                      <div
                        className={`h-1 rounded-full ${getStepColor(trace.type, trace.agent)}`}
                        style={{ width: `${Math.min((trace.duration / 3500) * 100, 100)}%` }}
                      ></div>
                    </div>
                    {trace.type === 'agent_delegation' && (
                      <div className="text-gray-600 italic">
                        → Delegating to specialized agent
                      </div>
                    )}
                    {trace.result && (
                      <div className="mt-1 p-1 bg-white rounded text-gray-600 font-mono text-xs truncate">
                        {trace.result.substring(0, 60)}...
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Agent Architecture Overview */}
      <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-xl font-bold mb-4">Multi-Agent Architecture Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {Object.entries(agents).map(([key, agent]) => {
            const Icon = agent.icon;
            return (
              <div key={key} className="text-center">
                <div className={`mx-auto w-16 h-16 ${agent.color} text-white rounded-full flex items-center justify-center mb-3`}>
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-sm mb-2">{agent.name}</h3>
                <p className="text-xs text-gray-600 mb-2">{agent.role}</p>
                <p className="text-xs text-gray-500">{agent.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tool Registry */}
      <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-xl font-bold mb-4">Shared Tool Registry</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {Object.entries(tools).map(([key, tool]) => {
            const Icon = tool.icon;
            return (
              <div key={key} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <div className={`p-2 rounded-full ${tool.color} text-white`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-medium text-xs">{tool.name}</div>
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

export default MultiAgentDemo;
