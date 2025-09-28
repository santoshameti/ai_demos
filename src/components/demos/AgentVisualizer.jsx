import React, { useState, useMemo } from 'react';

// AgentVisualizer.jsx
const AgentVisualizer = () => {
    // --- STATE MANAGEMENT ---
    const [currentStep, setCurrentStep] = useState(0);
    const [scenario, setScenario] = useState('multi-tool'); // 'simple-tool', 'multi-tool', 'greeting'

    // --- DATA & CONFIGURATION ---

    const steps = useMemo(() => {
        // Define all possible message contents and explanations based on the scenario
        const data = {
            'greeting': {
                totalSteps: 3,
                finalStep: 3,
                messages: {
                    userToAgent: { from: 'user', to: 'agent', content: "Hello, how are you?" },
                    agentToLlm1: { from: 'agent', to: 'llm', content: "User asks: \"Hello, how are you?\"" },
                    llmToAgent1: { from: 'llm', to: 'agent', content: "Stop Reason: COMPLETE\nAnswer: \"I'm doing well, thank you!\"" },
                    agentToUser: { from: 'agent', to: 'user', content: "I'm doing well, thank you!" },
                    agentToHistory: { from: 'agent', to: 'history', content: "Save full turn..." }
                },
            },
            'simple-tool': {
                totalSteps: 8,
                finalStep: 8,
                messages: {
                     userToAgent: { from: 'user', to: 'agent', content: "What's the weather in Bellevue?" },
                     agentToLlm1: { from: 'agent', to: 'llm', content: "User asks: \"What's the weather in Bellevue?\"" },
                     llmToAgent1: { from: 'llm', to: 'agent', content: "Stop Reason: TOOL_CALL\nTool: get_weather\nArgs: { location: 'Bellevue, WA' }" },
                     agentToExtApi: { from: 'agent', to: 'extApi', content: "Execute: get_weather('Bellevue, WA')" },
                     extApiToAgent: { from: 'extApi', to: 'agent', content: "Response: { \"temperature\": \"68°F\", \"condition\": \"Cloudy\" }" },
                     agentToLlm2: { from: 'agent', to: 'llm', content: "Context: Weather is { temp: '68°F' }. User asked: \"What's the weather in Bellevue?\"" },
                     llmToAgent2: { from: 'llm', to: 'agent', content: "The weather in Bellevue is currently 68°F and cloudy." },
                     agentToUser: { from: 'agent', to: 'user', content: "The weather in Bellevue is currently 68°F and cloudy." },
                     agentToHistory: { from: 'agent', to: 'history', content: "Save full turn..." }
                }
            },
            'multi-tool': {
                totalSteps: 12,
                finalStep: 12,
                messages: {
                    userToAgent: { from: 'user', to: 'agent', content: "For order #789, find the tracking number, get product details from the KB, and check the weather in the destination city, Bellevue, for delays." },
                    agentToLlm1: { from: 'agent', to: 'llm', content: "User asks about order #789..." },
                    llmToAgent1: { from: 'llm', to: 'agent', content: "Stop Reason: TOOL_CALL\nPlan:\n1. get_order_details(order_id: 789)\n2. get_product_info(product_id: ...)\n3. get_weather(city: ...)" },
                    agentToDb: { from: 'agent', to: 'db', content: "Execute: get_order_details(789)" },
                    dbToAgent: { from: 'db', to: 'agent', content: "Response: { tracking: '1Z999AA1', product_id: 'PROD456', city: 'Bellevue' }" },
                    agentToRag: { from: 'agent', to: 'rag', content: "Execute: get_product_info('PROD456')" },
                    ragToAgent: { from: 'rag', to: 'agent', content: "Response: { details: 'The 'Quantum Laptop' is a high-performance machine...' }" },
                    agentToExtApi: { from: 'agent', to: 'extApi', content: "Execute: get_weather('Bellevue')" },
                    extApiToAgent: { from: 'extApi', to: 'agent', content: "Response: { temperature: '68°F', condition: 'Cloudy', forecast: 'No major delays expected' }" },
                    agentToLlm2: { from: 'agent', to: 'llm', content: "Context:\n1. Tracking: 1Z999AA1\n2. Product: Quantum Laptop...\n3. Weather: 68°F, Cloudy, no delays." },
                    llmToAgent2: { from: 'llm', to: 'agent', content: "I've gathered all the details for order #789..." },
                    agentToUser: { from: 'agent', to: 'user', content: "Certainly! For order #789, the tracking number is 1Z999AA1. It's for the 'Quantum Laptop'. The weather in the destination city, Bellevue, is 68°F and cloudy, with no major delays expected." },
                    agentToHistory: { from: 'agent', to: 'history', content: "Save multi-tool turn..." }
                }
            }
        };
        
        const { messages } = data[scenario];

        // Construct the sequence of steps using the pre-defined messages
        return [
            { title: "Start State", explanation: "The system is idle. Select a scenario to see how the Agent/MCP handles different types of user requests.", activeComponents: [], messages: {} },
            { title: "1. User Sends Prompt", explanation: "The user sends a message. The Agent/MCP (Master Control Plane) receives the prompt as the central orchestrator.", activeComponents: ['user', 'agent'], messages: { userToAgent: messages.userToAgent } },
            { title: "2. Agent/MCP Calls LLM (First Pass)", explanation: "The Agent/MCP securely packages the user's prompt and sends it to the LLM to analyze the intent and create a plan.", activeComponents: ['agent', 'llm'], messages: { agentToLlm1: messages.agentToLlm1 } },
            { title: "3. LLM Plans & Recommends Tools", explanation: "The LLM analyzes the complex request. It determines that multiple tools are needed and returns a structured, multi-step plan to the Agent/MCP.", activeComponents: ['llm', 'agent'], messages: { llmToAgent1: messages.llmToAgent1 } },
            { title: "4. Orchestration: Call DB (Tool 1)", explanation: "The Agent/MCP begins executing the plan. It calls the first tool, a secure query to the internal Structured Database to fetch order details.", activeComponents: ['agent', 'db'], messages: { agentToDb: messages.agentToDb } },
            { title: "5. DB Returns Data", explanation: "The Structured Database returns the order information, including the tracking number, product ID, and destination city.", activeComponents: ['db', 'agent'], messages: { dbToAgent: messages.dbToAgent } },
            { title: "6. Orchestration: Call RAG API (Tool 2)", explanation: "Using the `product_id` from the previous step, the Agent/MCP calls the next tool in the plan: the RAG API, to search the unstructured knowledge base for product details.", activeComponents: ['agent', 'rag'], messages: { agentToRag: messages.agentToRag } },
            { title: "7. RAG API Returns Data", explanation: "The RAG API returns the relevant product information retrieved from the vector database.", activeComponents: ['rag', 'agent'], messages: { ragToAgent: messages.ragToAgent } },
            { title: "8. Orchestration: Call External API (Tool 3)", explanation: "Finally, using the `city` from step 5, the Agent/MCP calls the last tool: an external, public API to get the current weather.", activeComponents: ['agent', 'extApi'], messages: { agentToExtApi: messages.agentToExtApi } },
            { title: "9. External API Returns Data", explanation: "The weather API returns the requested forecast information to the Agent/MCP.", activeComponents: ['extApi', 'agent'], messages: { extApiToAgent: messages.extApiToAgent } },
            { title: "10. Agent/MCP Calls LLM (Final Pass)", explanation: "With all tasks in the plan completed, the Agent/MCP synthesizes the results from all three tool calls into a single, context-rich package for the LLM.", activeComponents: ['agent', 'llm'], messages: { agentToLlm2: messages.agentToLlm2 } },
            { title: "11. LLM Generates Final Answer", explanation: "The LLM receives the complete context and generates a final, consolidated, and human-readable answer that addresses all parts of the user's original request.", activeComponents: ['llm', 'agent'], messages: { llmToAgent2: messages.llmToAgent2 } },
            { title: "12. Agent Responds & Stores History", explanation: "The Agent/MCP delivers the final, synthesized answer to the user and logs the entire complex transaction (including all tool calls and responses) to the Conversation DB for audit and future reference.", activeComponents: ['agent', 'user', 'history'], messages: { agentToUser: messages.agentToUser, agentToHistory: messages.agentToHistory } },
        ];
    }, [scenario]);

    const totalSteps = useMemo(() => {
        if (scenario === 'multi-tool') return 12;
        if (scenario === 'simple-tool') return 8; 
        return 3;
    }, [scenario]);

    // A map to get the correct step data for any given step number and scenario
    const getStepDataFor = (stepNum) => {
        if (scenario === 'greeting') {
            const greetingSteps = [
                steps[0], steps[1], steps[2],
                { ...steps[3], title: "3. LLM Responds & Agent Stores History", explanation: "The LLM generates a direct answer. The Agent delivers it and stores the turn in the Conversation DB.", activeComponents: ['llm', 'agent', 'user', 'history'], messages: { agentToUser: steps[12].messages.agentToUser, agentToHistory: steps[12].messages.agentToHistory } }
            ];
            return greetingSteps[stepNum];
        }
        if (scenario === 'simple-tool') {
             const simpleToolSteps = [
                steps[0], steps[1], steps[2], 
                {...steps[3], title: "3. LLM Plans & Recommends Tool"},
                {...steps[8], title: "4. Orchestration: Call External API"}, 
                {...steps[9], title: "5. External API Returns Data"},
                {...steps[10], title: "6. Agent/MCP Calls LLM (Final Pass)"}, 
                {...steps[11], title: "7. LLM Generates Final Answer"},
                {...steps[12], title: "8. Agent Responds & Stores History"}
             ];
             return simpleToolSteps[stepNum];
        }
        // Default to multi-tool
        return steps[stepNum];
    }
    
    // --- EVENT HANDLERS ---
    const handleNext = () => setCurrentStep(prev => Math.min(prev + 1, totalSteps));
    const handleReset = () => setCurrentStep(0);
    const handleSelectScenario = (sc) => { setScenario(sc); setCurrentStep(0); };

    // --- STYLES ---
    const styles = `
    .agent-visualizer { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: #f0f2f5; display: flex; justify-content: center; align-items: center; padding: 20px; color: #333; }
    .agent-visualizer * { box-sizing: border-box; }
    .av-container { width: 100%; max-width: 1600px; background: white; border-radius: 20px; box-shadow: 0 10px 30px rgba(0,0,0,0.1); overflow: hidden; display: flex; height: 85vh; max-height: 850px; }
    
    /* Left Panel: Controls & Explanation */
    .av-controls { width: 400px; background-color: #f8f9fa; padding: 25px; border-right: 1px solid #e9ecef; display: flex; flex-direction: column; }
    .explanation-wrapper { flex-grow: 1; min-height: 0; display: flex; flex-direction: column; }
    .av-controls h2 { color: #2c3e50; margin-top: 0; padding-bottom: 10px; flex-shrink: 0; }
    .av-controls .explanation { background: #e9ecef; padding: 15px; border-radius: 8px; font-size: 0.95rem; line-height: 1.6; overflow-y: auto; flex-grow: 1; }
    .button-wrapper { flex-shrink: 0; padding-top: 15px; }
    .av-btn { background-color: #3498db; color: white; border: none; padding: 12px 20px; border-radius: 8px; cursor: pointer; font-size: 1rem; transition: all 0.2s ease; }
    .av-btn:hover { background-color: #2980b9; }
    .av-btn:disabled { background-color: #bdc3c7; cursor: not-allowed; }
    .av-btn.reset { background-color: #95a5a6; } .av-btn.reset:hover { background-color: #7f8c8d; }
    .button-group { display: grid; gap: 10px; margin-top: 10px; }
    .button-group.scenarios { grid-template-columns: 1fr 1fr 1fr; }
    .button-group.flow { grid-template-columns: 1fr 1fr; }

    /* Right Panel: Visualization Area */
    .av-diagram { flex-grow: 1; padding: 15px 30px; position: relative; display: grid; grid-template-columns: repeat(3, 1fr); grid-template-rows: repeat(3, 1fr); gap: 15px 40px; align-items: center; justify-items: center; }
    
    /* Component Boxes */
    .av-component { background: white; border: 2px solid #ced4da; border-radius: 12px; padding: 15px; text-align: center; transition: all 0.3s ease; box-shadow: 0 4px 6px rgba(0,0,0,0.05); width: 180px; font-size: 0.9rem; }
    .av-component.active { border-color: #3498db; box-shadow: 0 8px 20px rgba(52, 152, 219, 0.2); transform: translateY(-5px); }
    .av-component .label { font-weight: 600; color: #34495e; }
    .av-component .icon { font-size: 2rem; margin-bottom: 8px; }
    
    #av-user    { grid-column: 1; grid-row: 2; }
    #av-agent   { grid-column: 2; grid-row: 2; }
    #av-llm     { grid-column: 3; grid-row: 2; }
    #av-db      { grid-column: 1; grid-row: 1; }
    #av-rag     { grid-column: 2; grid-row: 1; }
    #av-extApi  { grid-column: 3; grid-row: 1; }
    #av-history { grid-column: 2; grid-row: 3; }
    
    /* Messages & Arrows */
    .av-message { position: absolute; background: #2c3e50; color: white; padding: 8px 12px; border-radius: 8px; font-size: 0.8rem; font-family: monospace; white-space: pre-wrap; max-width: 250px; opacity: 0; animation: fadeInMsg 0.4s ease forwards; z-index: 10; pointer-events: none; box-shadow: 0 4px 10px rgba(0,0,0,0.2); }
    @keyframes fadeInMsg { to { opacity: 1; } }
    
    .av-arrow { position: absolute; stroke: #34495e; stroke-width: 2.5; fill: none; stroke-dasharray: 1000; stroke-dashoffset: 1000; animation: drawArrow 0.6s ease-in-out forwards; }
    @keyframes drawArrow { to { stroke-dashoffset: 0; } }
    `;
    
    const currentStepData = getStepDataFor(currentStep);

    return (
        <div className="agent-visualizer">
            <style>{styles}</style>
            <div className="av-container">
                <div className="av-controls">
                    <div className="explanation-wrapper">
                        <h2>Agent Step: {currentStep > 0 ? currentStepData.title : "Start"}</h2>
                        <div className="explanation">
                            <p>{currentStepData.explanation}</p>
                        </div>
                    </div>
                    <div className="button-wrapper">
                         <div className="control-group">
                            <label style={{fontWeight: 600, marginBottom: 8}}>1. Select Scenario</label>
                            <div className="button-group scenarios">
                                <button onClick={() => handleSelectScenario('multi-tool')} className={`av-btn ${scenario === 'multi-tool' ? '' : 'reset'}`}>Multi-Tool</button>
                                <button onClick={() => handleSelectScenario('simple-tool')} className={`av-btn ${scenario === 'simple-tool' ? '' : 'reset'}`}>Simple Tool</button>
                                <button onClick={() => handleSelectScenario('greeting')} className={`av-btn ${scenario === 'greeting' ? '' : 'reset'}`}>Greeting</button>
                            </div>
                        </div>
                        <label style={{fontWeight: 600, marginBottom: 8, marginTop: '15px'}}>2. Control Flow</label>
                        <div className="button-group flow">
                            <button className="av-btn reset" onClick={handleReset}>Reset</button>
                            <button className="av-btn" onClick={handleNext} disabled={currentStep >= totalSteps}>Next Step ❯</button>
                        </div>
                    </div>
                </div>

                <div className="av-diagram">
                    {/* Components */}
                    <div id="av-user" className={`av-component ${currentStepData.activeComponents.includes('user') ? 'active' : ''}`}>
                        <div className="icon">👤</div><div className="label">You (User)</div>
                    </div>
                    <div id="av-agent" className={`av-component ${currentStepData.activeComponents.includes('agent') ? 'active' : ''}`}>
                        <div className="icon">🤖</div><div className="label">Agent </div>
                    </div>
                    <div id="av-llm" className={`av-component ${currentStepData.activeComponents.includes('llm') ? 'active' : ''}`}>
                        <div className="icon">🧠</div><div className="label">LLM</div>
                    </div>
                    <div id="av-db" className={`av-component ${currentStepData.activeComponents.includes('db') ? 'active' : ''}`}>
                        <div className="icon">🗃️</div><div className="label">Structured DB</div>
                    </div>
                    <div id="av-rag" className={`av-component ${currentStepData.activeComponents.includes('rag') ? 'active' : ''}`}>
                        <div className="icon">📚</div><div className="label">RAG API</div>
                    </div>
                    <div id="av-extApi" className={`av-component ${currentStepData.activeComponents.includes('extApi') ? 'active' : ''}`}>
                        <div className="icon">🌐</div><div className="label">External APIs</div>
                    </div>
                    <div id="av-history" className={`av-component ${currentStepData.activeComponents.includes('history') ? 'active' : ''}`}>
                        <div className="icon">💾</div><div className="label">Conversation DB</div>
                    </div>

                    {/* Messages */}
                    {Object.entries(currentStepData.messages).map(([key, msg]) => {
                        const positions = { user: { x: '16.6%', y: '50%' }, agent: { x: '50%', y: '50%' }, llm: { x: '83.3%', y: '50%' }, db: { x: '16.6%', y: '16.6%' }, rag: { x: '50%', y: '16.6%' }, extApi: { x: '83.3%', y: '16.6%' }, history: { x: '50%', y: '83.3%' } };
                        const fromPos = positions[msg.from]; const toPos = positions[msg.to];
                        const left = `calc((${fromPos.x} + ${toPos.x}) / 2)`;
                        const top = `calc((${fromPos.y} + ${toPos.y}) / 2)`;
                        return (<div key={key} className="av-message" style={{ top, left, transform: 'translate(-50%, -50%)' }}>{msg.content}</div>);
                    })}

                    {/* SVG Arrows */}
                    <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
                        <defs><marker id="arrowhead" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto"><polygon points="0 0, 10 3.5, 0 7" fill="#34495e"/></marker></defs>
                        {Object.values(currentStepData.messages).map(msg => {
                            const coords = { user: { x: '25%', y: '50%' }, agent: { x: '50%', y: '50%' }, llm: { x: '75%', y: '50%' }, db: { x: '25%', y: '25%' }, rag: { x: '50%', y: '25%' }, extApi: { x: '75%', y: '25%' }, history: { x: '50%', y: '75%' } };
                            return (<line key={`${msg.from}-${msg.to}`} x1={coords[msg.from].x} y1={coords[msg.from].y} x2={coords[msg.to].x} y2={coords[msg.to].y} className="av-arrow" markerEnd="url(#arrowhead)" />);
                        })}
                    </svg>
                </div>
            </div>
        </div>
    );
};

export default AgentVisualizer;
