// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import RAGVectorization from './components/demos/RAGVectorization';
import RAGDemo from './components/demos/RAGDemo';
import AgentsDemo from './components/demos/AgentsDemo';
import AgentVisualizer from './components/demos/AgentVisualizer.jsx';
import MultiAgentDemo from './components/demos/MultiAgentDemo';
import FineTuningDemo from './components/demos/FineTuningDemo';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/rag-vectorization" element={<RAGVectorization />} />
          <Route path="/rag-demo" element={<RAGDemo />} />
          <Route path="/agents-demo" element={<AgentsDemo />} />
          <Route path="/agent-visualization" element={<AgentVisualizer/>} />
          <Route path="/multi-agents-demo" element={<MultiAgentDemo />} />
          <Route path="/fine-tuning-demo" element={<FineTuningDemo />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
