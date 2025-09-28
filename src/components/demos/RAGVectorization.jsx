import React, { useState, useEffect, useMemo, useRef } from 'react';

// RAGvectorization.jsx
const RAGvectorization = () => {
    // --- STATE MANAGEMENT ---
    const [activeTab, setActiveTab] = useState('search');
    const [chunkingStrategy, setChunkingStrategy] = useState('low');
    const [searchQuery, setSearchQuery] = useState('Speedy dinner');
    const [vectorDimension, setVectorDimension] = useState('2d');
    const [rotation, setRotation] = useState({ x: -25, y: 35 });
    const isDragging = useRef(false);
    const prevMousePos = useRef({ x: 0, y: 0 });
    
    // New state to manage which score tooltip is visible
    const [hoveredRowKey, setHoveredRowKey] = useState(null);

    // --- DATA & CALCULATIONS ---
    const documents = useMemo(() => ({
        'A': { text: "The policy on fast cars", vec2d: [0.9, 0.2], vec3d: [0.9, 0.2, 0.1] },
        'B': { text: "Healthy food and quick meals", vec2d: [0.3, 0.8], vec3d: [0.3, 0.8, 0.2] },
        'C': { text: "Info on our delicious menu", vec2d: [0.2, 0.9], vec3d: [0.2, 0.9, 0.3] },
    }), []);

    const sampleQueries = useMemo(() => ({
        'Speedy dinner': { vec2d: [0.7, 0.7], vec3d: [0.7, 0.7, 0.1] },
        'Automobile rules': { vec2d: [0.8, 0.1], vec3d: [0.8, 0.1, 0.2] },
        'Restaurant options': { vec2d: [0.1, 0.8], vec3d: [0.1, 0.8, 0.4] },
    }), []);
    
    const queryVector = useMemo(() => {
        const queryData = sampleQueries[searchQuery];
        if (!queryData) return null;
        return vectorDimension === '2d' ? queryData.vec2d : queryData.vec3d;
    }, [searchQuery, vectorDimension, sampleQueries]);

    // --- MATH HELPER FUNCTIONS ---
    const dotProduct = (vecA, vecB) => vecA.reduce((sum, val, i) => sum + val * vecB[i], 0);
    const magnitude = (vec) => Math.sqrt(vec.reduce((sum, val) => sum + val * val, 0));
    const cosineSimilarity = (vecA, vecB) => {
        if (!vecA || !vecB) return 0;
        const magA = magnitude(vecA);
        const magB = magnitude(vecB);
        if (magA === 0 || magB === 0) return 0;
        return dotProduct(vecA, vecB) / (magA * magB);
    };

    const searchResults = useMemo(() => {
        if (!queryVector) return [];
        return Object.entries(documents)
            .map(([key, doc]) => {
                const docVec = vectorDimension === '2d' ? doc.vec2d : doc.vec3d;
                const score = cosineSimilarity(queryVector, docVec);
                return { key, text: doc.text, score, vector: docVec };
            })
            .sort((a, b) => b.score - a.score);
    }, [queryVector, documents, vectorDimension]);


    // --- EVENT HANDLERS ---
    const handleMouseDown = (e) => {
        isDragging.current = true;
        prevMousePos.current = { x: e.clientX, y: e.clientY };
    };
    const handleMouseMove = (e) => {
        if (!isDragging.current) return;
        const deltaX = e.clientX - prevMousePos.current.x;
        const deltaY = e.clientY - prevMousePos.current.y;
        setRotation(prev => ({ x: prev.x - deltaY * 0.5, y: prev.y + deltaX * 0.5 }));
        prevMousePos.current = { x: e.clientX, y: e.clientY };
    };
    const handleMouseUp = () => { isDragging.current = false; };
     useEffect(() => {
        const handleMove = (e) => handleMouseMove(e);
        const handleUp = () => handleMouseUp();
        window.addEventListener('mousemove', handleMove);
        window.addEventListener('mouseup', handleUp);
        return () => {
            window.removeEventListener('mousemove', handleMove);
            window.removeEventListener('mouseup', handleUp);
        };
    }, []);

    // --- STYLES ---
    const styles = `
    /* Main component styling */
    .rag-vector-sandbox { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); min-height: 100vh; display: flex; justify-content: center; align-items: center; padding: 20px; color: #333; }
    .rag-vector-sandbox * { box-sizing: border-box; }
    .sandbox-container { width: 100%; max-width: 1400px; background: white; border-radius: 20px; box-shadow: 0 20px 40px rgba(0,0,0,0.15); overflow: hidden; display: flex; flex-direction: column; min-height: 90vh; }
    .sandbox-tabs { display: flex; background-color: #f0f2f5; padding: 10px 30px 0 30px; border-bottom: 1px solid #ddd; }
    .tab-button { padding: 15px 25px; border: none; background: none; cursor: pointer; font-size: 1.1rem; font-weight: 500; color: #555; position: relative; transition: color 0.3s ease; }
    .tab-button::after { content: ''; position: absolute; bottom: 0; left: 50%; transform: translateX(-50%); width: 0; height: 3px; background-color: #3498db; transition: width 0.3s ease; }
    .tab-button.active { color: #2c3e50; font-weight: 600; }
    .tab-button.active::after { width: 80%; }
    .sandbox-content { padding: 30px 40px; flex-grow: 1; background-color: #f8f9fa; animation: fadeIn-rvs 0.5s ease; overflow-y: auto; }
    @keyframes fadeIn-rvs { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
    h1 { color: #2c3e50; text-align: center; margin-bottom: 25px; }
    h2 { color: #34495e; margin: 25px 0 15px 0; border-bottom: 2px solid #eee; padding-bottom: 10px; }
    p { line-height: 1.6; }
    /* Chunking Tab */
    .chunk-layout { display: grid; grid-template-columns: 1fr 1fr; gap: 30px; }
    .chunk-column { background: #fff; padding: 25px; border-radius: 10px; box-shadow: 0 4px 12px rgba(0,0,0,0.05); }
    .chunk-column h3 { color: #3498db; }
    .chunk { border: 2px solid #3498db; border-radius: 10px; padding: 20px; margin: 15px 0; background: #e8f4f8; position: relative; font-size: 0.9rem; }
    .chunk-label { position: absolute; top: -15px; left: 20px; background: #3498db; color: white; padding: 5px 15px; border-radius: 15px; font-size: 0.9rem; font-weight: bold; }
    .highlight-overlap { background: #fff3cd; padding: 2px 4px; border-radius: 3px; border: 1px solid #ffeaa7; }
    .pros-cons { padding-left: 20px; }
    .pros-cons li { margin-bottom: 5px; }
    .pros { color: #27ae60; }
    .cons { color: #e74c3c; }
    /* Search Tab */
    .search-layout { display: grid; grid-template-columns: 2fr 1.2fr; gap: 30px; height: 100%; }
    .search-controls { background: #fff; padding: 20px; border-radius: 10px; box-shadow: 0 4px 12px rgba(0,0,0,0.05); }
    .control-group { margin-bottom: 20px; }
    .control-group label { display: block; font-weight: 600; margin-bottom: 8px; color: #555; }
    .sample-queries button { background-color: #e9ecef; border: 1px solid #dee2e6; color: #495057; padding: 8px 12px; border-radius: 20px; cursor: pointer; transition: all 0.2s; margin: 0 5px 5px 0; }
    .sample-queries button:hover { background-color: #ced4da; }
    .sample-queries button.active { background-color: #3498db; color: white; border-color: #3498db; }
    .vector-display { font-family: monospace; font-size: 0.85rem; background: #f1f3f5; padding: 8px 12px; border-radius: 5px; margin-top: 10px; word-break: break-all; }
    .results-table { width: 100%; border-collapse: collapse; margin-top: 15px; font-size: 0.9rem; }
    .results-table th, .results-table td { padding: 10px; text-align: left; border-bottom: 1px solid #eee; vertical-align: middle; }
    .results-table th { background-color: #f8f9fa; }
    .score-cell { position: relative; cursor: help; }
    .text-column { max-width: 250px; }
    .vector-column .vector-display { font-size: 0.8rem; padding: 6px; }
    /* Tooltip */
    .score-tooltip { position: absolute; bottom: 100%; left: 50%; transform: translateX(-50%); width: 320px; background-color: #2c3e50; color: white; padding: 15px; border-radius: 8px; box-shadow: 0 5px 15px rgba(0,0,0,0.3); z-index: 100; font-size: 0.8rem; visibility: hidden; opacity: 0; transition: opacity 0.2s, visibility 0.2s; pointer-events: none; }
    .score-cell:hover .score-tooltip { visibility: visible; opacity: 1; }
    .score-tooltip h4 { margin-top: 0; color: #3498db; border-bottom: 1px solid #4a6572; padding-bottom: 5px; }
    .score-tooltip .formula { font-family: monospace; background: #34495e; padding: 10px; border-radius: 4px; margin-top: 10px; }
    .score-tooltip .formula .label { color: #95a5a6; }
    .score-tooltip .formula .value { color: #ecf0f1; }
    /* Vector Plot */
    .vector-plot-container { background: #2c3e50; border-radius: 15px; padding: 20px; display: flex; flex-direction: column; justify-content: center; align-items: center; color: white; }
    .plot-area { width: 100%; aspect-ratio: 1/1; position: relative; border: 1px solid #4a6572; border-radius: 10px; background: radial-gradient(circle, #34495e 0%, #2c3e50 100%); overflow: hidden; }
    .plot-area-3d { cursor: grab; perspective: 800px; }
    .plot-area-3d:active { cursor: grabbing; }
    .plot-scene { width: 100%; height: 100%; position: absolute; transform-style: preserve-3d; }
    .axis { position: absolute; background: rgba(255,255,255,0.3); }
    .x-axis { bottom: 50%; left: 0; width: 100%; height: 1px; }
    .y-axis { top: 0; left: 50%; height: 100%; width: 1px; }
    .z-axis { top: 0; left: 50%; height: 100%; width: 1px; transform: rotateY(90deg); }
    .vector-point { position: absolute; width: 16px; height: 16px; border-radius: 50%; transform: translate(-50%, -50%); transition: all 0.3s ease; display: flex; justify-content: center; align-items: center; font-size: 0.7rem; font-weight: bold; }
    .vector-point::after { content: attr(data-label); position: absolute; top: -20px; color: white; background: rgba(0,0,0,0.5); padding: 2px 5px; border-radius: 3px; }
    .doc-point { background-color: #3498db; border: 2px solid #a9cce3; }
    .query-point { background-color: #e74c3c; border: 2px solid #f5b7b1; z-index: 10; }
    /* Takeaways Tab */
    .takeaways-layout { display: grid; grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); gap: 30px; }
    .takeaway-card { background: #fff; padding: 25px; border-radius: 10px; box-shadow: 0 4px 12px rgba(0,0,0,0.05); }
    .takeaway-card ul { list-style-position: inside; padding-left: 0; }
    .takeaway-card li { margin-bottom: 8px; }
    .cost-box { background: #f8f9fa; border: 1px solid #e9ecef; padding: 15px; border-radius: 8px; margin-top: 15px; }
    .cost-box strong { color: #34495e; }
    `;

    // --- RENDER LOGIC ---

    // A small component to render the calculation inside the tooltip
    const CalculationTooltip = ({ docResult, queryVec }) => {
        const dp = dotProduct(queryVec, docResult.vector);
        const magQ = magnitude(queryVec);
        const magDoc = magnitude(docResult.vector);
        return (
            <div className="score-tooltip">
                <h4>Calculation for Doc '{docResult.key}'</h4>
                <div><strong>Formula:</strong> (A · B) / (||A|| * ||B||)</div>
                <div className="formula">
                    <div className="label">A (Query) = [{queryVec.map(n => n.toFixed(2)).join(', ')}]</div>
                    <div className="label">B (Doc {docResult.key}) = [{docResult.vector.map(n => n.toFixed(2)).join(', ')}]</div>
                    <hr style={{borderColor: '#4a6572', margin: '8px 0'}} />
                    <div><span className="label">A · B = </span><span className="value">{dp.toFixed(3)}</span></div>
                    <div><span className="label">||A|| = </span><span className="value">{magQ.toFixed(3)}</span></div>
                    <div><span className="label">||B|| = </span><span className="value">{magDoc.toFixed(3)}</span></div>
                    <hr style={{borderColor: '#4a6572', margin: '8px 0'}} />
                    <div><span className="label">Result = </span><span className="value">{docResult.score.toFixed(4)}</span></div>
                </div>
            </div>
        );
    };
    
    const renderChunkingTab = () => (
        <>
            <h1>Interactive Chunking Strategies</h1>
            <p>Chunking is the critical first step in RAG. How you split documents affects the context and focus of each vector. Explore the trade-offs between two common strategies.</p>
            <div className="chunk-layout">
                <div className="chunk-column">
                    <h3>Low Overlap (0-10%)</h3>
                    <p>This strategy splits text at natural boundaries with minimal or no shared text between chunks.</p>
                    <div className="chunk"><div className="chunk-label">Chunk 1</div>All customer inquiries must be acknowledged... expert knowledge.</div>
                    <div className="chunk"><div className="chunk-label">Chunk 2</div>Complex problems requiring expert knowledge must be escalated... until resolution.</div>
                    <ul className="pros-cons">
                        <li className="pros">✅ **Pros:** Creates distinct topics, reduces redundancy, and lowers storage costs.</li>
                        <li className="cons">❌ **Cons:** Can lose important context at chunk boundaries.</li>
                        <li>💡 **Ideal Use:** Factual, well-structured documents where sections are self-contained.</li>
                    </ul>
                </div>
                 <div className="chunk-column">
                    <h3>High Overlap (20-50%)</h3>
                    <p>This strategy ensures context from the end of one chunk is present at the start of the next.</p>
                    <div className="chunk"><div className="chunk-label">Chunk 1</div>...complex problems requiring expert knowledge. <span className="highlight-overlap">Complex problems... escalated to specialized teams...</span></div>
                    <div className="chunk"><div className="chunk-label">Chunk 2</div><span className="highlight-overlap">...address complex problems... escalated to specialized teams...</span> All escalations must be documented...</div>
                    <ul className="pros-cons">
                        <li className="pros">✅ **Pros:** Preserves context, improving retrieval for queries that span concepts.</li>
                        <li className="cons">❌ **Cons:** Increases storage and processing overhead.</li>
                        <li>💡 **Ideal Use:** Narrative or dense prose where context is crucial.</li>
                    </ul>
                </div>
            </div>
        </>
    );

    const renderSearchTab = () => (
         <>
            <h1>Vector Search Simulation</h1>
            <div className="search-layout">
                <div className="search-controls">
                    <h2>Controls & Results</h2>
                    <div className="control-group">
                        <label>1. Select a Sample Query</label>
                        <div className="sample-queries">
                            {Object.keys(sampleQueries).map(q => (<button key={q} onClick={() => setSearchQuery(q)} className={searchQuery === q ? 'active' : ''}>{q}</button>))}
                        </div>
                    </div>
                     <div className="control-group">
                        <label>2. Choose Vector Dimensions</label>
                        <div className="sample-queries">
                           <button onClick={() => setVectorDimension('2d')} className={vectorDimension === '2d' ? 'active' : ''}>2D Plot</button>
                           <button onClick={() => setVectorDimension('3d')} className={vectorDimension === '3d' ? 'active' : ''}>3D Plot</button>
                        </div>
                    </div>
                     <div className="control-group">
                         <label>3. View Vector Representations</label>
                         <strong>Query Vector (Q):</strong>
                         <div className="vector-display">{queryVector ? `[ ${queryVector.map(n => n.toFixed(2)).join(', ')} ]` : 'N/A'}</div>
                    </div>
                    <div className="control-group">
                         <label>4. Analyze Similarity Scores (Hover for calculation)</label>
                        <table className="results-table">
                            <thead><tr><th>Doc</th><th>Text</th><th>Score</th><th>Vector</th></tr></thead>
                            <tbody>
                                {searchResults.map(result => (
                                    <tr key={result.key}>
                                        <td><strong>{result.key}</strong></td>
                                        <td className="text-column">{result.text}</td>
                                        <td className="score-cell">
                                            <strong>{result.score.toFixed(2)}</strong>
                                            <CalculationTooltip docResult={result} queryVec={queryVector} />
                                        </td>
                                        <td className="vector-column">
                                            <div className="vector-display">[ {result.vector.map(n => n.toFixed(2)).join(', ')} ]</div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
                <div className="vector-plot-container">
                    <h3>{vectorDimension.toUpperCase()} Vector Space</h3>
                    <p style={{fontSize: '0.8rem', opacity: 0.8}}>{vectorDimension === '3d' ? 'Click and drag to rotate the view.' : 'Axes represent abstract semantic concepts.'}</p>
                    <div className={`plot-area ${vectorDimension === '3d' ? 'plot-area-3d' : ''}`} onMouseDown={vectorDimension === '3d' ? handleMouseDown : undefined}>
                        <div className="plot-scene" style={{ transform: vectorDimension === '3d' ? `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)` : '' }}>
                            <div className="axis x-axis"></div><div className="axis y-axis"></div>
                            {vectorDimension === '3d' && <div className="axis z-axis"></div>}
                            {Object.entries(documents).map(([key, doc]) => {
                                const vec = vectorDimension === '2d' ? doc.vec2d : doc.vec3d;
                                const style = vectorDimension === '2d' 
                                    ? { top: `${50 - vec[1] * 45}%`, left: `${50 + vec[0] * 45}%` }
                                    : { transform: `translate3d(${vec[0] * 150}px, ${-vec[1] * 150}px, ${vec[2] * 150}px)`};
                                return <div key={key} data-label={key} className="vector-point doc-point" style={style}></div>
                            })}
                            {queryVector && (<div data-label="Q" className="vector-point query-point" style={vectorDimension === '2d' ? { top: `${50 - queryVector[1] * 45}%`, left: `${50 + queryVector[0] * 45}%` } : { transform: `translate3d(${queryVector[0] * 150}px, ${-queryVector[1] * 150}px, ${queryVector[2] * 150}px)`}}></div>)}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );

    const renderTakeawaysTab = () => (
        <>
            <h1>Key Takeaways for RAG Implementation</h1>
            <p>Building a robust RAG system involves balancing precision, context, speed, and cost. Here are the key trade-offs to consider.</p>
            <div className="takeaways-layout">
                <div className="takeaway-card">
                    <h2>📏 Dimension Trade-offs</h2>
                    <ul>
                        <li><strong>Lower Dimensions (e.g., 384):</strong> Faster, less memory-intensive, and cheaper to store. Good for broad topics but may miss subtle nuances.</li>
                        <li><strong>Higher Dimensions (e.g., 1536):</strong> Captures more precise semantic detail. Better for complex content but requires more computational resources.</li>
                    </ul>
                    <div className="cost-box">
                        <h4>Cost & Performance Impact 💰</h4>
                        <p>Assuming standard 32-bit float vectors (4 bytes per dimension):</p>
                        <ul>
                           <li><strong>384-dim vector:</strong> 384 * 4 = 1,536 bytes (~1.5 KB) per vector.</li>
                           <li><strong>1536-dim vector:</strong> 1536 * 4 = 6,144 bytes (~6.0 KB) per vector.</li>
                        </ul>
                        <p>For 1 million chunks, this is a difference between **1.5 GB** and **6.0 GB** of storage.</p>
                    </div>
                </div>
                 <div className="takeaway-card">
                    <h2>🎯 Production Recommendations</h2>
                    <ul>
                        <li><strong>Chunk Strategy:</strong> Start with a moderate overlap (~10-15%). Recursive chunking based on document structure is often most effective.</li>
                        <li><strong>Chunk Size:</strong> Aim for 200-500 tokens to balance context and precision.</li>
                        <li><strong>Embedding Model:</strong> Choose a model that balances performance and cost. Your vector dimensions are determined by your chosen model.
                           <ul>
                              <li>`all-MiniLM-L6-v2`: 384 dimensions (fast, efficient).</li>
                              <li>`text-embedding-ada-002`: 1536 dimensions (high quality).</li>
                           </ul>
                        </li>
                    </ul>
                </div>
            </div>
        </>
    );

    return (
        <div className="rag-vector-sandbox">
            <style>{styles}</style>
            <div className="sandbox-container">
                <div className="sandbox-tabs">
                    <button onClick={() => setActiveTab('chunking')} className={`tab-button ${activeTab === 'chunking' ? 'active' : ''}`}>1. Chunking Strategies</button>
                    <button onClick={() => setActiveTab('search')} className={`tab-button ${activeTab === 'search' ? 'active' : ''}`}>2. Vector Search Simulation</button>
                    <button onClick={() => setActiveTab('takeaways')} className={`tab-button ${activeTab === 'takeaways' ? 'active' : ''}`}>3. Key Takeaways</button>
                </div>
                <div className="sandbox-content">
                    {activeTab === 'chunking' && renderChunkingTab()}
                    {activeTab === 'search' && renderSearchTab()}
                    {activeTab === 'takeaways' && renderTakeawaysTab()}
                </div>
            </div>
        </div>
    );
};

export default RAGvectorization;
