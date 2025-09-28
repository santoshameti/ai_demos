import React, { useState, useCallback } from 'react';
import { Upload, Search, FileText, Zap, Target, Brain, ChevronRight, Play, Pause, Eye, X, ArrowUpDown, Lightbulb, Hash } from 'lucide-react';

// Enhanced embedding vocabulary for multiple domains
const simpleEmbedding = (text) => {
  const words = text.toLowerCase().split(/\s+/);
  const vocab = [
    // AI/Tech terms
    'ai', 'machine', 'learning', 'data', 'model', 'algorithm', 'neural', 'network', 'computer', 'science', 'technology', 'artificial', 'intelligence', 'deep', 'training', 'research', 'system', 'human', 'future', 'automation',
    // Financial terms
    'financial', 'investment', 'portfolio', 'risk', 'return', 'market', 'stock', 'bond', 'asset', 'capital', 'fund', 'dividend', 'interest', 'banking', 'credit', 'loan', 'equity', 'debt', 'economy', 'currency',
    // Healthcare terms
    'healthcare', 'medical', 'patient', 'treatment', 'diagnosis', 'therapy', 'clinical', 'hospital', 'doctor', 'medicine', 'disease', 'health', 'care', 'pharmaceutical', 'drug', 'surgery', 'prevention', 'wellness', 'recovery', 'symptoms'
  ];
  
  return vocab.map(word => {
    const count = words.filter(w => w.includes(word) || word.includes(w)).length;
    return count / Math.sqrt(words.length);
  });
};

// Calculate cosine similarity
const cosineSimilarity = (a, b) => {
  const dotProduct = a.reduce((sum, val, i) => sum + val * b[i], 0);
  const magnitudeA = Math.sqrt(a.reduce((sum, val) => sum + val * val, 0));
  const magnitudeB = Math.sqrt(b.reduce((sum, val) => sum + val * val, 0));
  return dotProduct / (magnitudeA * magnitudeB) || 0;
};

// Enhanced document chunking
const chunkDocument = (content, chunkSize = 300) => {
  const sentences = content.split(/[.!?]+/).filter(s => s.trim().length > 0);
  const chunks = [];
  let currentChunk = '';
  
  for (const sentence of sentences) {
    if ((currentChunk + sentence).length > chunkSize && currentChunk.length > 0) {
      chunks.push(currentChunk.trim() + '.');
      currentChunk = sentence;
    } else {
      currentChunk += (currentChunk ? ' ' : '') + sentence;
    }
  }
  
  if (currentChunk.trim()) {
    chunks.push(currentChunk.trim() + '.');
  }
  
  return chunks.length > 0 ? chunks : [content];
};

// Highlight similar terms in text
const highlightSimilarTerms = (text, queryWords) => {
  if (!queryWords || queryWords.length === 0) return text;
  
  let highlightedText = text;
  const vocab = [
    'ai', 'machine', 'learning', 'data', 'model', 'algorithm', 'neural', 'network', 'computer', 'science', 'technology', 'artificial', 'intelligence', 'deep', 'training', 'research', 'system', 'human', 'future', 'automation',
    'financial', 'investment', 'portfolio', 'risk', 'return', 'market', 'stock', 'bond', 'asset', 'capital', 'fund', 'dividend', 'interest', 'banking', 'credit', 'loan', 'equity', 'debt', 'economy', 'currency',
    'healthcare', 'medical', 'patient', 'treatment', 'diagnosis', 'therapy', 'clinical', 'hospital', 'doctor', 'medicine', 'disease', 'health', 'care', 'pharmaceutical', 'drug', 'surgery', 'prevention', 'wellness', 'recovery', 'symptoms'
  ];
  
  queryWords.forEach(word => {
    const regex = new RegExp(`\\b${word}\\b`, 'gi');
    highlightedText = highlightedText.replace(regex, `<mark class="bg-yellow-200 px-1 rounded">$&</mark>`);
  });

  vocab.forEach(vocabWord => {
    if (queryWords.some(qw => qw.includes(vocabWord) || vocabWord.includes(qw))) {
      const regex = new RegExp(`\\b${vocabWord}\\b`, 'gi');
      highlightedText = highlightedText.replace(regex, `<mark class="bg-blue-100 px-1 rounded">$&</mark>`);
    }
  });

  return highlightedText;
};

// Expanded sample documents with multiple topics
const sampleDocs = [
  {
    name: "ai_comprehensive.txt",
    content: "Artificial Intelligence (AI) is a transformative branch of computer science that aims to create intelligent machines capable of performing tasks that typically require human intelligence. These tasks include learning, reasoning, problem-solving, perception, and language understanding. Machine learning, a fundamental subset of AI, enables computers to learn and improve from experience without being explicitly programmed for each specific task. Through sophisticated algorithms, machines can identify patterns in vast datasets and make predictions or decisions based on this learned knowledge. Deep learning represents the cutting edge of machine learning, utilizing neural networks with multiple layers to analyze complex data structures. These deep neural networks can process unstructured data like images, audio, and text with remarkable accuracy. The applications of AI span across numerous industries, from autonomous vehicles that navigate roads safely to recommendation systems that personalize our digital experiences. Natural language processing allows machines to understand and generate human language, enabling chatbots and virtual assistants to communicate effectively with users. Computer vision systems can interpret and analyze visual information, powering everything from medical imaging diagnostics to facial recognition technology. The future of AI holds immense potential for scientific research breakthroughs and automation of complex human tasks."
  },
  {
    name: "investment_strategies.txt",
    content: "Modern investment strategies require a comprehensive understanding of financial markets, risk management, and portfolio diversification principles. Successful investors typically employ a balanced approach that combines growth-oriented assets with stable income-generating investments. Equity investments in stocks offer potential for capital appreciation but come with higher volatility and market risk. Investors must carefully analyze company fundamentals, including revenue growth, profit margins, and competitive positioning within their respective industries. Fixed-income securities such as government and corporate bonds provide regular interest payments and principal protection, serving as stabilizing forces in investment portfolios. Asset allocation strategies involve distributing investments across different asset classes, geographic regions, and market sectors to minimize overall portfolio risk. Dollar-cost averaging allows investors to reduce the impact of market timing by making regular investments regardless of market conditions. Alternative investments like real estate investment trusts, commodities, and private equity can provide additional diversification benefits. Risk tolerance assessment is crucial for determining appropriate investment strategies, as younger investors can typically accept higher risk for potentially greater long-term returns. Regular portfolio rebalancing ensures that asset allocations remain aligned with investment objectives and risk preferences over time."
  },
  {
    name: "healthcare_innovation.txt",
    content: "Healthcare innovation continues to revolutionize patient care through breakthrough medical technologies, personalized treatment approaches, and data-driven diagnostic methods. Precision medicine represents a paradigm shift toward tailoring medical treatments to individual patient characteristics, including genetic makeup, lifestyle factors, and environmental influences. Advanced genomic sequencing technologies enable healthcare providers to identify genetic predispositions to diseases and develop targeted therapeutic interventions. Telemedicine platforms have expanded access to healthcare services, allowing patients to receive medical consultations and monitoring from remote locations. Electronic health records systems improve care coordination among healthcare providers while reducing medical errors and enhancing patient safety protocols. Artificial intelligence applications in healthcare include medical imaging analysis, drug discovery acceleration, and predictive analytics for patient outcomes. Robotic surgical systems provide surgeons with enhanced precision and minimally invasive treatment options, resulting in reduced recovery times and improved patient satisfaction. Wearable health monitoring devices enable continuous tracking of vital signs, physical activity, and chronic disease management outside traditional healthcare settings. Pharmaceutical research and development processes have been streamlined through computational modeling and machine learning algorithms that identify promising drug compounds more efficiently. Preventive healthcare initiatives focus on early disease detection, lifestyle modification programs, and population health management strategies."
  },
  {
    name: "sustainable_energy.txt", 
    content: "Sustainable energy solutions are transforming the global energy landscape through renewable technologies, energy storage innovations, and smart grid infrastructure development. Solar photovoltaic systems have achieved remarkable cost reductions and efficiency improvements, making solar energy increasingly competitive with traditional fossil fuel sources. Wind energy generation continues to expand with larger, more efficient turbines that can harness wind resources both onshore and offshore. Energy storage technologies, particularly lithium-ion batteries and emerging alternatives, address the intermittency challenges associated with renewable energy sources. Smart grid systems utilize advanced sensors, communication networks, and automated controls to optimize energy distribution and consumption patterns. Electric vehicle adoption is accelerating the transition toward sustainable transportation, supported by expanding charging infrastructure and improving battery technology. Green hydrogen production through electrolysis offers potential for long-term energy storage and industrial applications in steel production and chemical manufacturing. Carbon capture and storage technologies provide pathways for reducing greenhouse gas emissions from existing industrial processes. Energy efficiency improvements in buildings through better insulation, LED lighting, and smart HVAC systems significantly reduce energy consumption. Policy frameworks including renewable energy standards, carbon pricing mechanisms, and clean energy incentives drive investment in sustainable energy projects and technologies."
  }
];

const RAGDemo = () => {
  const [documents, setDocuments] = useState([]);
  const [query, setQuery] = useState('');
  const [queryWords, setQueryWords] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [showVisualization, setShowVisualization] = useState(false);
  const [overlay, setOverlay] = useState(null);
  const [queryVector, setQueryVector] = useState([]);
  const [searchVectors, setSearchVectors] = useState([]);
  const [rankedVectors, setRankedVectors] = useState([]);

  const steps = [
    "Query received",
    "Query vectorized", 
    "Vector similarity search",
    "Results ranked by similarity",
    "Context retrieved & highlighted"
  ];

  // Load sample documents
  const loadSampleDocs = () => {
    const processedDocs = sampleDocs.map(doc => ({
      ...doc,
      embedding: simpleEmbedding(doc.content),
      chunks: chunkDocument(doc.content)
    }));
    setDocuments(processedDocs);
  };

  // Handle file upload
  const handleFileUpload = useCallback((event) => {
    const files = Array.from(event.target.files);
    
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target.result;
        const newDoc = {
          name: file.name,
          content,
          embedding: simpleEmbedding(content),
          chunks: chunkDocument(content)
        };
        setDocuments(prev => [...prev, newDoc]);
      };
      reader.readAsText(file);
    });
  }, []);

  // Perform search with step-by-step visualization
  const performSearch = async () => {
    if (!query.trim() || documents.length === 0) return;
    
    setIsSearching(true);
    setShowVisualization(true);
    setCurrentStep(0);
    setQueryWords(query.toLowerCase().split(/\s+/));

    // Step 1: Query received
    await new Promise(resolve => setTimeout(resolve, 1000));
    setCurrentStep(1);

    // Step 2: Query vectorized
    const queryEmbedding = simpleEmbedding(query);
    setQueryVector(queryEmbedding);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setCurrentStep(2);

    // Step 3: Vector similarity search
    const results = documents.map(doc => ({
      ...doc,
      similarity: cosineSimilarity(queryEmbedding, doc.embedding)
    }));
    setSearchVectors(results);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setCurrentStep(3);

    // Step 4: Results ranked by similarity
    const rankedResults = [...results].sort((a, b) => b.similarity - a.similarity);
    setRankedVectors(rankedResults);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setCurrentStep(4);

    // Step 5: Context retrieved
    setSearchResults(rankedResults);
    setIsSearching(false);
    await new Promise(resolve => setTimeout(resolve, 500));
  };

  const VectorVisualization = ({ embedding, label, similarity, detailed = false }) => (
    <div className="bg-gray-50 p-3 rounded border">
      <div className="text-sm font-medium mb-2">{label}</div>
      <div className="flex flex-wrap gap-1 mb-2">
        {embedding.slice(0, detailed ? 20 : 10).map((val, i) => (
          <div 
            key={i}
            className="w-4 h-4 bg-blue-500 rounded-sm"
            style={{ 
              opacity: Math.max(0.1, Math.abs(val)),
              backgroundColor: val > 0 ? '#3b82f6' : '#ef4444'
            }}
            title={`Dimension ${i}: ${val.toFixed(3)}`}
          />
        ))}
        {!detailed && embedding.length > 10 && (
          <span className="text-xs text-gray-500">...+{embedding.length - 10} more</span>
        )}
      </div>
      {similarity !== undefined && (
        <div className="text-sm text-blue-600 font-medium">
          Similarity: {(similarity * 100).toFixed(1)}%
        </div>
      )}
    </div>
  );

  // Fixed overlay with smaller height and guaranteed close button visibility
  const DetailedOverlay = ({ title, content, onClose }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg w-[90vw] max-w-5xl h-[65vh] flex flex-col shadow-2xl">
        <div className="flex justify-between items-center p-3 border-b bg-gray-50 flex-shrink-0">
          <h2 className="text-lg font-semibold truncate pr-4">{title}</h2>
          <button 
            onClick={onClose} 
            className="p-2 hover:bg-red-100 rounded-full transition-colors flex-shrink-0 z-10 bg-white border-2 border-red-300 text-red-600 hover:border-red-500"
            title="Close overlay"
          >
            <X size={18} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4" style={{ maxHeight: 'calc(65vh - 60px)' }}>
          {content}
        </div>
      </div>
    </div>
  );

  const VectorDetailView = ({ vectors, title, showSimilarity = false }) => {
    const [expandedItems, setExpandedItems] = useState(new Set());
    
    const toggleExpanded = (index) => {
      const newExpanded = new Set(expandedItems);
      if (newExpanded.has(index)) {
        newExpanded.delete(index);
      } else {
        newExpanded.add(index);
      }
      setExpandedItems(newExpanded);
    };

    return (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold mb-4">{title}</h3>
        <div className="space-y-3 max-h-[45vh] overflow-y-auto pr-2">
          {vectors.map((item, index) => {
            const isExpanded = expandedItems.has(index);
            return (
              <div key={index} className="bg-gray-50 p-4 rounded-lg">
                <div 
                  className="flex justify-between items-center mb-3 cursor-pointer hover:bg-gray-100 p-2 rounded"
                  onClick={() => toggleExpanded(index)}
                >
                  <div className="flex items-center">
                    <ChevronRight 
                      size={16} 
                      className={`mr-2 transform transition-transform ${isExpanded ? 'rotate-90' : ''}`}
                    />
                    <span className="font-medium">{item.name || `Vector ${index + 1}`}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    {showSimilarity && item.similarity !== undefined && (
                      <span className="text-blue-600 font-bold">
                        {(item.similarity * 100).toFixed(2)}%
                      </span>
                    )}
                    <span className="text-xs text-gray-500">
                      {isExpanded ? 'Click to collapse' : 'Click to expand'}
                    </span>
                  </div>
                </div>
                
                {!isExpanded && (
                  <div className="flex items-center gap-2 opacity-75">
                    <div className="flex gap-1">
                      {item.embedding?.slice(0, 5).map((val, i) => (
                        <div 
                          key={i}
                          className="w-4 h-4 rounded border"
                          style={{ 
                            backgroundColor: val > 0 ? `rgba(59, 130, 246, ${Math.abs(val) * 2})` : `rgba(239, 68, 68, ${Math.abs(val) * 2})`
                          }}
                          title={`Dimension ${i}: ${val.toFixed(3)}`}
                        />
                      ))}
                      <span className="text-xs text-gray-500 self-center">...{item.embedding?.length - 5} more</span>
                    </div>
                  </div>
                )}
                
                {isExpanded && (
                  <>
                    <div className="grid grid-cols-10 gap-1 mb-3 max-h-32 overflow-y-auto">
                      {item.embedding?.map((val, i) => (
                        <div key={i} className="text-center">
                          <div 
                            className="w-8 h-8 rounded border flex items-center justify-center text-xs font-mono"
                            style={{ 
                              backgroundColor: val > 0 ? `rgba(59, 130, 246, ${Math.abs(val) * 2})` : `rgba(239, 68, 68, ${Math.abs(val) * 2})`,
                              color: Math.abs(val) > 0.3 ? 'white' : 'black'
                            }}
                            title={`Dimension ${i}: ${val.toFixed(3)}`}
                          >
                            {val.toFixed(1)}
                          </div>
                          <div className="text-xs text-gray-500 mt-1">d{i}</div>
                        </div>
                      ))}
                    </div>
                    
                    {item.content && (
                      <div className="mt-3 p-3 bg-white rounded text-sm max-h-24 overflow-y-auto">
                        <strong>Content:</strong> {item.content}
                      </div>
                    )}
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const DocumentDetailView = ({ doc }) => {
    const [activeTab, setActiveTab] = useState('content');
    const chunks = chunkDocument(doc.content);
    const chunkEmbeddings = chunks.map(chunk => ({
      text: chunk,
      embedding: simpleEmbedding(chunk)
    }));

    return (
      <div className="space-y-4">
        <div className="flex border-b">
          {[
            { id: 'content', label: 'Full Content', icon: FileText },
            { id: 'chunks', label: 'Chunked Content', icon: Hash },
            { id: 'embeddings', label: 'Chunk Embeddings', icon: Brain }
          ].map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center px-4 py-2 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <Icon size={16} className="mr-2" />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="max-h-[40vh] overflow-y-auto">
          {activeTab === 'content' && (
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold mb-3">Original Document</h4>
              <div className="bg-white p-3 rounded border text-sm leading-relaxed">
                {doc.content}
              </div>
              <div className="mt-3 text-xs text-gray-600">
                Length: {doc.content.length} characters | Words: {doc.content.split(/\s+/).length}
              </div>
            </div>
          )}

          {activeTab === 'chunks' && (
            <div className="space-y-3">
              <h4 className="font-semibold">Document Chunks ({chunks.length} total)</h4>
              {chunks.map((chunk, index) => (
                <div key={index} className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-blue-600">Chunk {index + 1}</span>
                    <span className="text-xs text-gray-500">{chunk.length} chars</span>
                  </div>
                  <div className="bg-white p-3 rounded border text-sm">
                    {chunk}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'embeddings' && (
            <div className="space-y-3">
              <h4 className="font-semibold">Chunk Embeddings</h4>
              {chunkEmbeddings.map((item, index) => (
                <div key={index} className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-purple-600">Chunk {index + 1} Vector</span>
                    <span className="text-xs text-gray-500">{item.embedding.length}D</span>
                  </div>
                  
                  <div className="grid grid-cols-10 gap-1 mb-3">
                    {item.embedding.map((val, i) => (
                      <div key={i} className="text-center">
                        <div 
                          className="w-6 h-6 rounded border flex items-center justify-center text-xs font-mono"
                          style={{ 
                            backgroundColor: val > 0 ? `rgba(59, 130, 246, ${Math.abs(val) * 2})` : `rgba(239, 68, 68, ${Math.abs(val) * 2})`,
                            color: Math.abs(val) > 0.3 ? 'white' : 'black'
                          }}
                          title={`Dimension ${i}: ${val.toFixed(3)}`}
                        >
                          {val.toFixed(1)}
                        </div>
                        <div className="text-xs text-gray-400 mt-1">d{i}</div>
                      </div>
                    ))}
                  </div>

                  <div className="bg-white p-3 rounded border text-sm">
                    <strong>Text:</strong> {item.text}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          RAG Demo: Deep Dive into Vector Search
        </h1>
        <p className="text-gray-600">
          Interactive demonstration with detailed vector analysis and content highlighting
        </p>
      </div>

      {/* Document Upload Section */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg mb-6">
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <Upload className="mr-2" size={20} />
          1. Load Documents
        </h2>
        
        <div className="flex gap-4 mb-4">
          <button
            onClick={loadSampleDocs}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
          >
            Load Sample Documents (AI, Finance, Healthcare, Energy)
          </button>
          
          <label className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700 transition-colors cursor-pointer">
            Upload Text Files
            <input
              type="file"
              multiple
              accept=".txt"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {documents.map((doc, index) => (
            <div key={index} className="bg-white p-4 rounded border">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center">
                  <FileText size={16} className="mr-2 text-blue-600" />
                  <span className="font-medium text-sm">{doc.name}</span>
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={() => setOverlay({
                      title: `Document Analysis: ${doc.name}`,
                      content: <DocumentDetailView doc={doc} />
                    })}
                    className="text-green-600 hover:bg-green-50 p-1 rounded"
                    title="View document details"
                  >
                    <FileText size={14} />
                  </button>
                  <button
                    onClick={() => setOverlay({
                      title: `Document Vector: ${doc.name}`,
                      content: <VectorDetailView vectors={[doc]} title="Document Embedding" />
                    })}
                    className="text-blue-600 hover:bg-blue-50 p-1 rounded"
                    title="View vector details"
                  >
                    <Eye size={14} />
                  </button>
                </div>
              </div>
              <p className="text-xs text-gray-600 line-clamp-3">
                {doc.content.substring(0, 150)}...
              </p>
              <div className="mt-2 flex justify-between items-center">
                <div className="text-xs text-green-600 flex items-center">
                  <Hash size={12} className="mr-1" />
                  Vectorized ({doc.embedding.length}D)
                </div>
                <div className="text-xs text-purple-600">
                  {doc.chunks.length} chunks
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Search Section */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg mb-6">
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <Search className="mr-2" size={20} />
          2. Search Query
        </h2>
        
        <div className="flex gap-4 mb-4">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try: 'What is machine learning?' or 'investment strategies'"
            className="flex-1 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
          <button
            onClick={performSearch}
            disabled={isSearching || !query.trim() || documents.length === 0}
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center"
          >
            {isSearching ? <Pause className="mr-2" size={16} /> : <Play className="mr-2" size={16} />}
            Search
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          <button onClick={() => setQuery('What is machine learning?')} className="text-sm bg-white border rounded px-3 py-1 hover:bg-gray-50">
            What is machine learning?
          </button>
          <button onClick={() => setQuery('investment strategies')} className="text-sm bg-white border rounded px-3 py-1 hover:bg-gray-50">
            investment strategies
          </button>
          <button onClick={() => setQuery('healthcare innovation')} className="text-sm bg-white border rounded px-3 py-1 hover:bg-gray-50">
            healthcare innovation
          </button>
          <button onClick={() => setQuery('sustainable energy')} className="text-sm bg-white border rounded px-3 py-1 hover:bg-gray-50">
            sustainable energy
          </button>
          <button onClick={() => setQuery('neural networks')} className="text-sm bg-white border rounded px-3 py-1 hover:bg-gray-50">
            neural networks
          </button>
          <button onClick={() => setQuery('portfolio diversification')} className="text-sm bg-white border rounded px-3 py-1 hover:bg-gray-50">
            portfolio diversification
          </button>
          <button onClick={() => setQuery('precision medicine')} className="text-sm bg-white border rounded px-3 py-1 hover:bg-gray-50">
            precision medicine
          </button>
          <button onClick={() => setQuery('renewable energy')} className="text-sm bg-white border rounded px-3 py-1 hover:bg-gray-50">
            renewable energy
          </button>
        </div>
      </div>

      {/* Step-by-step Process Visualization */}
      {showVisualization && (
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <Zap className="mr-2" size={20} />
            3. RAG Process Visualization
          </h2>
          
          <div className="flex items-center justify-between mb-6">
            {steps.map((step, index) => (
              <div key={index} className="flex items-center">
                <div className={`relative w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-500 ${
                  index <= currentStep ? 'bg-purple-600 text-white' : 'bg-gray-200 text-gray-500'
                }`}>
                  {index + 1}
                  {(index === 1 && queryVector.length > 0) || 
                   (index === 2 && searchVectors.length > 0) || 
                   (index === 3 && rankedVectors.length > 0) ? (
                    <button
                      onClick={() => {
                        if (index === 1) {
                          setOverlay({
                            title: "Query Vector Details",
                            content: <VectorDetailView vectors={[{ embedding: queryVector, name: `"${query}"` }]} title="Query Embedding" />
                          });
                        } else if (index === 2) {
                          setOverlay({
                            title: "Similarity Search Results",
                            content: <VectorDetailView vectors={searchVectors} title="Document Vectors with Similarities" showSimilarity={true} />
                          });
                        } else if (index === 3) {
                          setOverlay({
                            title: "Ranked Vector Results",
                            content: <VectorDetailView vectors={rankedVectors} title="Re-ranked by Similarity Score" showSimilarity={true} />
                          });
                        }
                      }}
                      className="absolute -top-2 -right-2 bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs hover:bg-blue-600"
                      title="View details"
                    >
                      <Eye size={10} />
                    </button>
                  ) : null}
                </div>
                {index < steps.length - 1 && (
                  <ChevronRight className={`mx-2 transition-colors duration-500 ${
                    index < currentStep ? 'text-purple-600' : 'text-gray-300'
                  }`} size={20} />
                )}
              </div>
            ))}
          </div>

          <div className="text-center mb-4">
            <div className="text-lg font-medium text-purple-700">
              {steps[currentStep]}
            </div>
            {isSearching && (
              <div className="text-sm text-gray-600 mt-1">
                Processing step {currentStep + 1} of {steps.length}...
              </div>
            )}
          </div>

          {/* Quick Vector Preview */}
          {currentStep >= 1 && query && (
            <div className="mb-4">
              <VectorVisualization 
                embedding={queryVector} 
                label={`Query Vector: "${query}"`}
              />
            </div>
          )}
        </div>
      )}

      {/* Search Results */}
      {searchResults.length > 0 && (
        <div className="bg-gradient-to-r from-orange-50 to-red-50 p-6 rounded-lg">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <Target className="mr-2" size={20} />
            4. Search Results with Highlighted Matches
          </h2>
          
          <div className="mb-4 p-3 bg-yellow-50 rounded-lg border-l-4 border-yellow-400">
            <div className="flex items-center mb-2">
              <Lightbulb className="mr-2" size={16} />
              <span className="font-medium">Content Highlighting Legend:</span>
            </div>
            <div className="text-sm space-y-1">
              <div><span className="bg-yellow-200 px-2 py-1 rounded">Yellow</span> = Direct query term matches</div>
              <div><span className="bg-blue-100 px-2 py-1 rounded">Blue</span> = Semantic vocabulary matches</div>
            </div>
          </div>
          
          <div className="space-y-4">
            {searchResults.map((result, index) => (
              <div key={index} className="bg-white p-4 rounded-lg border border-gray-200">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold text-white mr-3 ${
                      index === 0 ? 'bg-green-500' : index === 1 ? 'bg-blue-500' : 'bg-gray-500'
                    }`}>
                      {index + 1}
                    </div>
                    <span className="font-medium">{result.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setOverlay({
                        title: `Detailed Analysis: ${result.name}`,
                        content: (
                          <div className="space-y-4">
                            <VectorDetailView vectors={[result]} title="Document Vector" showSimilarity={true} />
                            <div className="border-t pt-4">
                              <h4 className="font-semibold mb-2">Similarity Calculation:</h4>
                              <div className="bg-gray-50 p-3 rounded text-sm font-mono">
                                <div>Query Vector · Document Vector = {(queryVector.reduce((sum, val, i) => sum + val * result.embedding[i], 0)).toFixed(4)}</div>
                                <div>|Query Vector| = {Math.sqrt(queryVector.reduce((sum, val) => sum + val * val, 0)).toFixed(4)}</div>
                                <div>|Document Vector| = {Math.sqrt(result.embedding.reduce((sum, val) => sum + val * val, 0)).toFixed(4)}</div>
                                <div className="border-t pt-2 mt-2 font-semibold">
                                  Cosine Similarity = {(result.similarity * 100).toFixed(2)}%
                                </div>
                              </div>
                            </div>
                          </div>
                        )
                      })}
                      className="text-blue-600 hover:bg-blue-50 p-1 rounded"
                      title="Detailed analysis"
                    >
                      <Eye size={14} />
                    </button>
                    <div className="text-right">
                      <div className="text-lg font-bold text-orange-600">
                        {(result.similarity * 100).toFixed(1)}%
                      </div>
                      <div className="text-xs text-gray-500">similarity</div>
                    </div>
                  </div>
                </div>
                
                <div 
                  className="text-gray-700 mb-3 leading-relaxed"
                  dangerouslySetInnerHTML={{ 
                    __html: highlightSimilarTerms(result.content, queryWords) 
                  }}
                />
                
                <VectorVisualization 
                  embedding={result.embedding} 
                  label="Document Vector"
                  similarity={result.similarity}
                />
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h3 className="font-semibold mb-2 flex items-center">
              <Brain className="mr-2" size={16} />
              Similarity & Retrieval Process
            </h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-700">
              <div>
                <p className="mb-2"><strong>Vector Similarity:</strong> Cosine similarity measures the angle between vectors, ranging from -1 (opposite) to +1 (identical).</p>
                <p><strong>Formula:</strong> similarity = (A · B) / (|A| × |B|)</p>
              </div>
              <div>
                <p className="mb-2"><strong>Content Highlighting:</strong> Shows which terms contributed to the similarity score.</p>
                <p><strong>Ranking:</strong> Documents are ordered by similarity score, with highest matches first.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Enhanced Educational Notes */}
      <div className="mt-8 bg-gray-50 p-6 rounded-lg">
        <h3 className="text-lg font-semibold mb-3">Enhanced RAG Demo Features:</h3>
        <div className="grid md:grid-cols-2 gap-6 text-sm text-gray-700">
          <div>
            <h4 className="font-semibold mb-2 text-gray-900">Vector Analysis:</h4>
            <ul className="space-y-1 list-disc list-inside">
              <li>Detailed vector visualization with individual dimension values</li>
              <li>Step-by-step similarity calculation breakdown</li>
              <li>Interactive overlays for deep-dive analysis</li>
              <li>Color-coded vector representations (blue=positive, red=negative)</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2 text-gray-900">Content Enhancement:</h4>
            <ul className="space-y-1 list-disc list-inside">
              <li>Multi-domain content (AI, Finance, Healthcare, Energy)</li>
              <li>Realistic document chunking (3-4 chunks per document)</li>
              <li>Intelligent content highlighting based on query terms</li>
              <li>Cross-domain semantic matching capabilities</li>
            </ul>
          </div>
        </div>
        <div className="mt-4 p-3 bg-yellow-50 rounded border-l-4 border-yellow-400">
          <p className="text-sm text-yellow-800">
            <strong>Educational Value:</strong> This enhanced demo reveals the mathematical foundations of semantic search across multiple domains, 
            making abstract concepts like vector embeddings and cosine similarity tangible through interactive visualization 
            and detailed breakdowns of each computational step.
          </p>
        </div>
      </div>

      {/* Overlay Modal */}
      {overlay && (
        <DetailedOverlay
          title={overlay.title}
          content={overlay.content}
          onClose={() => setOverlay(null)}
        />
      )}
    </div>
  );
};

export default RAGDemo;
