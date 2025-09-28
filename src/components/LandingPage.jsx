// src/components/LandingPage.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Database, 
  Brain, 
  Zap, 
  Settings, 
  ArrowRight, 
  Sparkles,
  Play,
  Star,
  TrendingUp,
  Users
} from 'lucide-react';

const demos = [
  {
    id: 'rag-vectorization',
    title: 'RAG Vectorization & Dimensions',
    description: 'Explore vector embeddings, dimensionality reduction, and semantic search capabilities in RAG systems.',
    icon: Database,
    color: 'bg-gradient-to-br from-blue-500 to-blue-600',
    hoverColor: 'group-hover:from-blue-600 group-hover:to-blue-700',
    path: '/rag-vectorization',
    features: ['Vector Search', 'Dimension Reduction', 'Semantic Similarity'],
    complexity: 'Intermediate',
    estimatedTime: '10 min'
  },
  {
    id: 'rag-demo',
    title: 'RAG Demo',
    description: 'Interactive demonstration of Retrieval-Augmented Generation with document processing and querying.',
    icon: Brain,
    color: 'bg-gradient-to-br from-emerald-500 to-emerald-600',
    hoverColor: 'group-hover:from-emerald-600 group-hover:to-emerald-700',
    path: '/rag-demo',
    features: ['Document Processing', 'Intelligent Retrieval', 'Context-Aware Generation'],
    complexity: 'Beginner',
    estimatedTime: '8 min'
  },
  {
    id: 'agent-visualization',
    title: 'Agent Orchestration Visualization',
    description: 'Advanced orchestration of specialized AI agent orchestrating between multiple AI tools and completing the task.', 
    icon: Zap,
    color: 'bg-gradient-to-br from-green-500 to-green-600',
    hoverColor: 'group-hover:from-purple-600 group-hover:to-purple-700',
    path: '/agents-demo',
    features: ['Agent Orchestration', 'Business Intelligence', 'Real-time Collaboration', 'Tool Integration'],
    complexity: 'Advanced',
    estimatedTime: '15 min',
    isNew: true,
    isFeatured: true
  },
  {
    id: 'agents-demo',
    title: 'Agentic System',
    description: 'Advanced orchestration of specialized AI agent orchestrating between multiple AI tools and completing the task.', 
    icon: Zap,
    color: 'bg-gradient-to-br from-purple-500 to-purple-600',
    hoverColor: 'group-hover:from-purple-600 group-hover:to-purple-700',
    path: '/agents-demo',
    features: ['Agent Orchestration', 'Business Intelligence', 'Real-time Collaboration', 'Tool Integration'],
    complexity: 'Advanced',
    estimatedTime: '15 min',
    isNew: true,
    isFeatured: true
  },
  {
    id: 'multi-agents-demo',
    title: 'Multi-Agent System',
    description: 'Advanced orchestration of specialized AI agents collaborating to solve complex business problems with real-time coordination.',
    icon: Zap,
    color: 'bg-gradient-to-br from-purple-500 to-purple-600',
    hoverColor: 'group-hover:from-purple-600 group-hover:to-purple-700',
    path: '/multi-agents-demo',
    features: ['Agent Orchestration', 'Business Intelligence', 'Real-time Collaboration', 'Tool Integration'],
    complexity: 'Advanced',
    estimatedTime: '15 min',
    isNew: true,
    isFeatured: true
  },
  {
    id: 'fine-tuning-demo',
    title: 'Fine Tuning Demo',
    description: 'Model fine-tuning interface for customizing AI models with your specific data and requirements.',
    icon: Settings,
    color: 'bg-gradient-to-br from-orange-500 to-orange-600',
    hoverColor: 'group-hover:from-orange-600 group-hover:to-orange-700',
    path: '/fine-tuning-demo',
    features: ['Model Customization', 'Training Pipeline', 'Performance Metrics'],
    complexity: 'Advanced',
    estimatedTime: '12 min'
  }
];

const DemoCard = ({ demo }) => {
  const IconComponent = demo.icon;
  
  const getComplexityColor = (complexity) => {
    switch (complexity) {
      case 'Beginner': return 'bg-gradient-to-r from-green-100 to-green-200 text-green-800 border-green-300';
      case 'Intermediate': return 'bg-gradient-to-r from-yellow-100 to-yellow-200 text-yellow-800 border-yellow-300';
      case 'Advanced': return 'bg-gradient-to-r from-red-100 to-red-200 text-red-800 border-red-300';
      default: return 'bg-gradient-to-r from-gray-100 to-gray-200 text-gray-800 border-gray-300';
    }
  };
  
  return (
    <Link
      to={demo.path}
      className={`group relative block p-6 bg-white rounded-2xl shadow-lg border border-gray-200 hover:shadow-2xl hover:border-gray-300 transition-all duration-300 transform hover:-translate-y-2 ${
        demo.isFeatured ? 'ring-2 ring-purple-500 ring-opacity-50' : ''
      }`}
    >
      {/* Decorative background pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent to-gray-50 rounded-2xl opacity-50"></div>
      
      {demo.isNew && (
        <div className="absolute -top-3 -right-3 z-10">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg animate-pulse">
            <Star className="w-3 h-3 inline mr-1" />
            NEW
          </div>
        </div>
      )}
      
      {demo.isFeatured && (
        <div className="absolute -top-2 -left-2 z-10">
          <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full shadow-md">
            ⭐ Featured
          </div>
        </div>
      )}
      
      <div className="relative z-10">
        <div className="flex items-start space-x-4">
          <div className={`p-4 rounded-xl ${demo.color} ${demo.hoverColor} text-white group-hover:scale-110 transition-all duration-300 shadow-lg relative overflow-hidden`}>
            <IconComponent size={28} />
            {demo.id === 'agents-demo' && (
              <>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-ping"></div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full"></div>
              </>
            )}
            {/* Subtle shine effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white to-transparent opacity-20 transform -skew-x-12 group-hover:translate-x-full transition-transform duration-1000"></div>
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xl font-bold text-gray-900 group-hover:text-gray-700 transition-colors">
                {demo.title}
              </h3>
              <ArrowRight 
                size={24} 
                className="text-gray-400 group-hover:text-purple-600 group-hover:translate-x-2 transition-all duration-300" 
              />
            </div>
            
            <div className="flex items-center gap-3 mb-4">
              <span className={`px-3 py-1 text-xs font-semibold rounded-full border ${getComplexityColor(demo.complexity)}`}>
                {demo.complexity}
              </span>
              <span className="px-3 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-700 border border-gray-200">
                ⏱️ {demo.estimatedTime}
              </span>
              {demo.isNew && (
                <span className="px-3 py-1 text-xs font-semibold rounded-full bg-gradient-to-r from-purple-100 to-purple-200 text-purple-800 border border-purple-300">
                  🚀 Latest
                </span>
              )}
            </div>
            
            <p className="text-gray-600 text-sm leading-relaxed mb-4">
              {demo.description}
            </p>
            
            <div className="flex flex-wrap gap-2 mb-5">
              {demo.features.map((feature, index) => (
                <span 
                  key={index} 
                  className="text-xs bg-gradient-to-r from-gray-50 to-gray-100 text-gray-700 px-3 py-1 rounded-full border border-gray-200 hover:from-gray-100 hover:to-gray-200 transition-all duration-200"
                >
                  {feature}
                </span>
              ))}
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-medium text-gray-500 uppercase tracking-wide group-hover:text-purple-600 transition-colors">
                <Play size={14} />
                Start Demo
              </div>
              <div className="text-xs text-gray-400">
                Interactive Experience
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-60 h-60 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000"></div>
      </div>

      {/* Header */}
      <header className="relative bg-white/80 backdrop-blur-lg shadow-lg border-b border-white/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative p-3 bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-600 rounded-2xl shadow-lg">
                <Sparkles className="h-8 w-8 text-white" />
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-600 rounded-2xl blur-lg opacity-50 scale-110"></div>
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 bg-clip-text text-transparent">
                  AI Demo Collection
                </h1>
                <p className="text-gray-600 text-sm font-medium">Interactive demonstrations of cutting-edge AI technologies</p>
              </div>
            </div>
            
            <div className="hidden md:flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <TrendingUp className="w-4 h-4 text-green-500" />
                <span className="font-medium">Live Demos</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Users className="w-4 h-4 text-blue-500" />
                <span className="font-medium">Interactive</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative max-w-7xl mx-auto px-6 lg:px-8 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-block p-2 bg-gradient-to-r from-purple-100 via-blue-100 to-indigo-100 rounded-2xl mb-8">
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <h2 className="text-5xl font-extrabold bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 bg-clip-text text-transparent mb-6">
                Explore AI Technologies
              </h2>
              <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-8">
                Dive into interactive demos showcasing the latest in AI innovation. From advanced RAG systems to 
                sophisticated multi-agent orchestration, experience the future of artificial intelligence.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <div className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-500 to-indigo-600 text-white px-6 py-3 rounded-full text-sm font-semibold shadow-lg">
                  <Zap className="w-5 h-5" />
                  New: Advanced Multi-Agent Demo Available
                </div>
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium border border-green-200">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  All Systems Online
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Demo Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {demos.map((demo) => (
            <DemoCard key={demo.id} demo={demo} />
          ))}
        </div>

        {/* Stats Section */}
        <div className="bg-white/60 backdrop-blur-lg rounded-3xl shadow-xl border border-white/20 p-8 mb-16">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Demo Statistics</h3>
            <p className="text-gray-600">Real-time insights into our AI demonstration platform</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-2xl p-6 mb-4 group-hover:scale-105 transition-transform duration-300 shadow-lg">
                <div className="text-4xl font-bold mb-2">4</div>
                <div className="text-sm font-medium opacity-90">Interactive Demos</div>
              </div>
            </div>
            
            <div className="text-center group">
              <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white rounded-2xl p-6 mb-4 group-hover:scale-105 transition-transform duration-300 shadow-lg">
                <div className="text-4xl font-bold mb-2">∞</div>
                <div className="text-sm font-medium opacity-90">Possibilities</div>
              </div>
            </div>
            
            <div className="text-center group">
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-2xl p-6 mb-4 group-hover:scale-105 transition-transform duration-300 shadow-lg">
                <div className="text-4xl font-bold mb-2">React</div>
                <div className="text-sm font-medium opacity-90">Powered</div>
              </div>
            </div>
            
            <div className="text-center group">
              <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-2xl p-6 mb-4 group-hover:scale-105 transition-transform duration-300 shadow-lg">
                <div className="text-4xl font-bold mb-2">Local</div>
                <div className="text-sm font-medium opacity-90">Development</div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Highlights */}
        <div className="bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 rounded-3xl shadow-2xl p-12 text-white">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">Why Choose Our AI Demos?</h3>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Experience cutting-edge AI technology through hands-on, interactive demonstrations
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 group-hover:bg-white/20 transition-all duration-300">
                <Brain className="w-12 h-12 mx-auto mb-4 text-blue-400" />
                <h4 className="text-xl font-bold mb-3">Advanced AI Models</h4>
                <p className="text-gray-300">
                  Explore state-of-the-art language models, vector databases, and neural architectures
                </p>
              </div>
            </div>
            
            <div className="text-center group">
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 group-hover:bg-white/20 transition-all duration-300">
                <Zap className="w-12 h-12 mx-auto mb-4 text-purple-400" />
                <h4 className="text-xl font-bold mb-3">Real-Time Interaction</h4>
                <p className="text-gray-300">
                  See AI agents collaborate, make decisions, and solve complex problems in real-time
                </p>
              </div>
            </div>
            
            <div className="text-center group">
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 group-hover:bg-white/20 transition-all duration-300">
                <Settings className="w-12 h-12 mx-auto mb-4 text-emerald-400" />
                <h4 className="text-xl font-bold mb-3">Customizable & Extensible</h4>
                <p className="text-gray-300">
                  Built with modern React, easily customizable for your own AI experiments
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Start Info */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 bg-white/60 backdrop-blur-lg px-6 py-4 rounded-full shadow-lg border border-white/20">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-gray-700 font-medium">Running locally at</span>
            <code className="bg-gray-900 text-green-400 px-3 py-1 rounded-md text-sm font-mono">
              http://localhost:3000
            </code>
          </div>
        </div>
      </main>

      <style jsx>{`
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
};

export default LandingPage;
