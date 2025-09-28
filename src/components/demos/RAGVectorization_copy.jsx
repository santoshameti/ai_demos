import React, { useState, useEffect } from 'react';

// RAGvectorization.jsx
const RAGvectorization = () => {
    // State to track the current active slide index
    const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
    const totalSlides = 7; // The total number of slides in the component

    // --- Component Logic ---

    /**
     * Handles changing the slide forward or backward.
     * @param {number} direction - The direction to move (-1 for previous, 1 for next).
     */
    const changeSlide = (direction) => {
        setCurrentSlideIndex(prevIndex => {
            const newIndex = prevIndex + direction;
            // Clamp the index within the valid range of slides
            if (newIndex < 0) return 0;
            if (newIndex >= totalSlides) return totalSlides - 1;
            return newIndex;
        });
    };

    /**
     * Effect to handle keyboard navigation (left/right arrow keys).
     * The event listener is added when the component mounts and cleaned up when it unmounts.
     */
    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === 'ArrowLeft') {
                changeSlide(-1);
            } else if (event.key === 'ArrowRight') {
                changeSlide(1);
            }
        };

        document.addEventListener('keydown', handleKeyDown);

        // Cleanup function to remove the event listener
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, []); // Empty dependency array ensures this effect runs only once

    // --- Styles ---

    // All CSS is scoped to the `.rag-vector-component` class to prevent style conflicts
    const styles = `
    .rag-vector-component {
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        min-height: 100vh;
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 20px;
    }
    
    .rag-vector-component * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
    }
    
    .rag-vector-component .slide-container {
        max-width: 1400px;
        width: 100%;
        background: white;
        border-radius: 20px;
        box-shadow: 0 20px 40px rgba(0,0,0,0.1);
        overflow: hidden;
    }
    
    .rag-vector-component .slide {
        display: none;
        padding: 40px;
        min-height: 800px;
    }
    
    .rag-vector-component .slide.active {
        display: block;
        animation: fadeIn-rv 0.5s ease-in-out;
    }
    
    @keyframes fadeIn-rv {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
    
    .rag-vector-component h1 {
        color: #2c3e50;
        margin-bottom: 30px;
        font-size: 2.2rem;
        text-align: center;
        border-bottom: 3px solid #3498db;
        padding-bottom: 15px;
    }
    
    .rag-vector-component h2 {
        color: #34495e;
        margin: 20px 0 15px 0;
        font-size: 1.6rem;
    }
    
    .rag-vector-component .content-box {
        background: #f8f9fa;
        border-left: 4px solid #3498db;
        padding: 20px;
        margin: 20px 0;
        border-radius: 8px;
        font-size: 1rem;
        line-height: 1.6;
    }
    
    .rag-vector-component .chunk {
        border: 2px solid #3498db;
        border-radius: 10px;
        padding: 20px;
        margin: 15px 0;
        background: #e8f4f8;
        position: relative;
    }
    
    .rag-vector-component .chunk-label {
        position: absolute;
        top: -15px;
        left: 20px;
        background: #3498db;
        color: white;
        padding: 5px 15px;
        border-radius: 15px;
        font-size: 0.9rem;
        font-weight: bold;
    }
    
    .rag-vector-component .highlight-overlap {
        background: #fff3cd;
        padding: 2px 4px;
        border-radius: 3px;
        border: 1px solid #ffeaa7;
    }
    
    .rag-vector-component .vector-comparison {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 30px;
        margin: 25px 0;
    }
    
    .rag-vector-component .scenario {
        border: 2px solid #e74c3c;
        border-radius: 15px;
        padding: 25px;
        background: #fff;
    }
    
    .rag-vector-component .scenario h3 {
        color: #e74c3c;
        margin-bottom: 20px;
        font-size: 1.4rem;
        text-align: center;
    }
    
    .rag-vector-component .vector-display {
        background: #2c3e50;
        color: white;
        padding: 15px;
        border-radius: 8px;
        font-family: monospace;
        margin: 10px 0;
        text-align: center;
        word-break: break-all;
    }
    
    .rag-vector-component .correlation-score {
        color: white;
        padding: 12px;
        border-radius: 8px;
        text-align: center;
        font-size: 1.2rem;
        font-weight: bold;
        margin-top: 15px;
    }
    
    .rag-vector-component .low-correlation { background: #e74c3c; }
    .rag-vector-component .high-correlation { background: #27ae60; }
    
    .rag-vector-component .dimension-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 30px;
        margin: 25px 0;
    }
    
    .rag-vector-component .dimension-box {
        border: 3px solid #9b59b6;
        border-radius: 15px;
        padding: 25px;
        background: #f8f5ff;
    }
    
    .rag-vector-component .dimension-title {
        color: #9b59b6;
        font-size: 1.4rem;
        font-weight: bold;
        text-align: center;
        margin-bottom: 20px;
    }
    
    .rag-vector-component .pros-cons {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 15px;
        margin: 15px 0;
    }
    
    .rag-vector-component .pros, .rag-vector-component .cons {
        padding: 15px;
        border-radius: 8px;
    }
    
    .rag-vector-component .pros {
        background: #d5f4e6;
        border-left: 4px solid #27ae60;
    }
    
    .rag-vector-component .cons {
        background: #fadbd8;
        border-left: 4px solid #e74c3c;
    }
    
    .rag-vector-component .takeaway {
        background: #2c3e50;
        color: white;
        padding: 20px;
        border-radius: 10px;
        margin: 25px 0;
        text-align: center;
        font-size: 1.1rem;
        font-weight: bold;
    }
    
    .rag-vector-component .navigation {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 20px 40px;
        background: #34495e;
    }
    
    .rag-vector-component .nav-btn {
        background: #3498db;
        color: white;
        border: none;
        padding: 15px 30px;
        border-radius: 25px;
        cursor: pointer;
        font-size: 1rem;
        transition: all 0.3s ease;
    }
    
    .rag-vector-component .nav-btn:hover {
        background: #2980b9;
        transform: translateY(-2px);
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    }
    
    .rag-vector-component .nav-btn:disabled {
        background: #7f8c8d;
        cursor: not-allowed;
        transform: none;
        box-shadow: none;
    }
    
    .rag-vector-component .slide-counter {
        color: white;
        font-size: 1.2rem;
    }
    `;

    // --- Render Method ---

    return (
        <div className="rag-vector-component">
            <style>{styles}</style>
            <div className="slide-container">
                
                {/* Slide 1: Sample Content */}
                <div className={`slide ${currentSlideIndex === 0 ? 'active' : ''}`}>
                    <h1>Sample Content: Customer Service Policy</h1>
                    <div className="content-box">
                        <strong>Our Customer Service Standards:</strong><br /><br />
                        All customer inquiries must be acknowledged within 2 hours during business hours and within 24 hours on weekends. Response quality is measured by customer satisfaction scores, which should maintain above 85% positive ratings. Our support team uses a tiered escalation system where Level 1 agents handle basic questions, Level 2 agents manage technical issues, and Level 3 specialists address complex problems requiring expert knowledge.
                        <br /><br />
                        Complex problems requiring expert knowledge must be escalated to specialized teams within 30 minutes. These teams include Technical Support for software issues, Billing Department for payment concerns, and Product Specialists for feature-related questions. All escalations must be documented in our ticketing system with detailed case notes. Customer communication during escalation should be proactive, informing them of expected resolution timeframes and providing regular status updates every 4 hours until resolution.
                    </div>
                    <div className="takeaway">
                        📝 This content will demonstrate how different chunking strategies affect vector similarity
                    </div>
                </div>

                {/* Slide 2: Low Overlap Chunking */}
                <div className={`slide ${currentSlideIndex === 1 ? 'active' : ''}`}>
                    <h1>Low Overlap Chunking Strategy</h1>
                    <h2>Clean separation at natural boundaries</h2>
                    <div className="chunk">
                        <div className="chunk-label">Chunk 1</div>
                        All customer inquiries must be acknowledged within 2 hours during business hours and within 24 hours on weekends. Response quality is measured by customer satisfaction scores, which should maintain above 85% positive ratings. Our support team uses a tiered escalation system where Level 1 agents handle basic questions, Level 2 agents manage technical issues, and Level 3 specialists address complex problems requiring expert knowledge.
                    </div>
                    <div className="chunk">
                        <div className="chunk-label">Chunk 2</div>
                        Complex problems requiring expert knowledge must be escalated to specialized teams within 30 minutes. These teams include Technical Support for software issues, Billing Department for payment concerns, and Product Specialists for feature-related questions. All escalations must be documented in our ticketing system with detailed case notes. Customer communication during escalation should be proactive, informing them of expected resolution timeframes and providing regular status updates every 4 hours until resolution.
                    </div>
                    <div className="takeaway">
                        ⚡ Minimal overlap = Distinct semantic focus = Lower vector correlation
                    </div>
                </div>

                {/* Slide 3: High Overlap Chunking */}
                <div className={`slide ${currentSlideIndex === 2 ? 'active' : ''}`}>
                    <h1>High Overlap Chunking Strategy</h1>
                    <h2>Overlapping content windows for better context</h2>
                    <div className="chunk">
                        <div className="chunk-label">Chunk 1</div>
                        All customer inquiries must be acknowledged within 2 hours during business hours and within 24 hours on weekends. Response quality is measured by customer satisfaction scores, which should maintain above 85% positive ratings. Our support team uses a tiered escalation system where Level 1 agents handle basic questions, Level 2 agents manage technical issues, and Level 3 specialists address complex problems requiring expert knowledge. <span className="highlight-overlap">Complex problems requiring expert knowledge must be escalated to specialized teams within 30 minutes.</span>
                    </div>
                    <div className="chunk">
                        <div className="chunk-label">Chunk 2</div>
                        <span className="highlight-overlap">Level 3 specialists address complex problems requiring expert knowledge. Complex problems requiring expert knowledge must be escalated to specialized teams within 30 minutes.</span> These teams include Technical Support for software issues, Billing Department for payment concerns, and Product Specialists for feature-related questions. All escalations must be documented in our ticketing system with detailed case notes. Customer communication during escalation should be proactive, informing them of expected resolution timeframes and providing regular status updates every 4 hours until resolution.
                    </div>
                    <div className="takeaway">
                        🔗 Significant overlap = Shared context = Higher vector correlation
                    </div>
                </div>
                
                {/* Slide 4: Vector Correlation - 4 Dimensions */}
                <div className={`slide ${currentSlideIndex === 3 ? 'active' : ''}`}>
                    <h1>Vector Representations: 4-Dimensional Space</h1>
                    <div className="vector-comparison">
                        <div className="scenario">
                            <h3>Low Overlap Chunks</h3>
                            <div>
                                <strong>Chunk 1 Vector (4D):</strong>
                                <div className="vector-display">[0.9, 0.2, 0.1, 0.4]</div>
                                <small>Focus: response times, satisfaction, basic support</small>
                            </div>
                            <div>
                                <strong>Chunk 2 Vector (4D):</strong>
                                <div className="vector-display">[0.1, 0.1, 0.9, 0.8]</div>
                                <small>Focus: escalation, specialized teams, documentation</small>
                            </div>
                            <div className="correlation-score low-correlation">
                                Cosine Similarity: 0.35<br />
                                <small>(Low correlation - distinct topics)</small>
                            </div>
                        </div>
                        <div className="scenario">
                            <h3>High Overlap Chunks</h3>
                            <div>
                                <strong>Chunk 1 Vector (4D):</strong>
                                <div className="vector-display">[0.7, 0.3, 0.6, 0.5]</div>
                                <small>Mixed: basic support + escalation bridge</small>
                            </div>
                            <div>
                                <strong>Chunk 2 Vector (4D):</strong>
                                <div className="vector-display">[0.3, 0.2, 0.8, 0.7]</div>
                                <small>Mixed: escalation bridge + specialized handling</small>
                            </div>
                            <div className="correlation-score high-correlation">
                                Cosine Similarity: 0.81<br />
                                <small>(High correlation - shared context)</small>
                            </div>
                        </div>
                    </div>
                    <div className="takeaway">
                        📊 4D vectors show clear correlation difference: 0.35 vs 0.81
                    </div>
                </div>

                {/* Slide 5: Vector Correlation - 8 Dimensions */}
                <div className={`slide ${currentSlideIndex === 4 ? 'active' : ''}`}>
                    <h1>Vector Representations: 8-Dimensional Space</h1>
                    <div className="vector-comparison">
                        <div className="scenario">
                            <h3>Low Overlap Chunks</h3>
                            <div>
                                <strong>Chunk 1 Vector (8D):</strong>
                                <div className="vector-display">[0.9, 0.2, 0.1, 0.4, 0.8, 0.1, 0.3, 0.2]</div>
                                <small>Detailed: response_times, satisfaction, agents, hierarchy</small>
                            </div>
                            <div>
                                <strong>Chunk 2 Vector (8D):</strong>
                                <div className="vector-display">[0.1, 0.1, 0.9, 0.8, 0.2, 0.9, 0.7, 0.8]</div>
                                <small>Detailed: escalation, teams, documentation, communication</small>
                            </div>
                            <div className="correlation-score low-correlation">
                                Cosine Similarity: 0.28<br />
                                <small>(Even lower - more precise distinction)</small>
                            </div>
                        </div>
                        <div className="scenario">
                            <h3>High Overlap Chunks</h3>
                            <div>
                                <strong>Chunk 1 Vector (8D):</strong>
                                <div className="vector-display">[0.7, 0.3, 0.6, 0.5, 0.6, 0.4, 0.5, 0.4]</div>
                                <small>Nuanced blend with escalation concepts emerging</small>
                            </div>
                            <div>
                                <strong>Chunk 2 Vector (8D):</strong>
                                <div className="vector-display">[0.3, 0.2, 0.8, 0.7, 0.4, 0.7, 0.6, 0.7]</div>
                                <small>Nuanced blend maintaining escalation bridge</small>
                            </div>
                            <div className="correlation-score high-correlation">
                                Cosine Similarity: 0.86<br />
                                <small>(Even higher - better context capture)</small>
                            </div>
                        </div>
                    </div>
                    <div className="takeaway">
                        🎯 8D vectors capture subtler relationships: 0.28 vs 0.86 (wider gap)
                    </div>
                </div>

                {/* Slide 6: Dimension Impact Analysis */}
                <div className={`slide ${currentSlideIndex === 5 ? 'active' : ''}`}>
                    <h1>Impact of Vector Dimensions</h1>
                    <div className="dimension-grid">
                        <div className="dimension-box">
                            <div className="dimension-title">4-Dimensional Vectors</div>
                            <div className="pros-cons">
                                <div className="pros">
                                    <h4>✅ Advantages</h4>
                                    <ul>
                                        <li>Fast computation</li>
                                        <li>Low memory usage</li>
                                        <li>Quick similarity searches</li>
                                        <li>Simple to visualize</li>
                                    </ul>
                                </div>
                                <div className="cons">
                                    <h4>❌ Limitations</h4>
                                    <ul>
                                        <li>Less semantic precision</li>
                                        <li>May miss nuances</li>
                                        <li>Higher false positives</li>
                                        <li>Limited context capture</li>
                                    </ul>
                                </div>
                            </div>
                            <div style={{ background: '#3498db', color: 'white', padding: '15px', borderRadius: '8px', textAlign: 'center', marginTop: '15px' }}>
                                <strong>Storage per chunk:</strong> 16 bytes<br />
                                <strong>Similarity range:</strong> 0.35 - 0.81
                            </div>
                        </div>
                        <div className="dimension-box">
                            <div className="dimension-title">8-Dimensional Vectors</div>
                            <div className="pros-cons">
                                <div className="pros">
                                    <h4>✅ Advantages</h4>
                                    <ul>
                                        <li>Higher semantic precision</li>
                                        <li>Better context understanding</li>
                                        <li>Captures subtle relationships</li>
                                        <li>More accurate retrieval</li>
                                    </ul>
                                </div>
                                <div className="cons">
                                    <h4>❌ Limitations</h4>
                                    <ul>
                                        <li>Slower computation</li>
                                        <li>Higher memory usage</li>
                                        <li>More complex tuning</li>
                                        <li>Potential overfitting</li>
                                    </ul>
                                </div>
                            </div>
                            <div style={{ background: '#e74c3c', color: 'white', padding: '15px', borderRadius: '8px', textAlign: 'center', marginTop: '15px' }}>
                                <strong>Storage per chunk:</strong> 32 bytes (2x)<br />
                                <strong>Similarity range:</strong> 0.28 - 0.86
                            </div>
                        </div>
                    </div>
                    <div className="takeaway">
                        ⚖️ Production systems typically use 384-1536 dimensions for optimal balance
                    </div>
                </div>
                
                {/* Slide 7: Key Insights */}
                <div className={`slide ${currentSlideIndex === 6 ? 'active' : ''}`}>
                    <h1>Key Insights for RAG Implementation</h1>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px', margin: '40px 0' }}>
                        <div style={{ background: '#ecf0f1', padding: '30px', borderRadius: '15px' }}>
                            <h3 style={{ color: '#2980b9', marginBottom: '20px' }}>🔄 Chunk Overlap Impact</h3>
                            <div style={{ background: 'white', padding: '20px', borderRadius: '10px', margin: '15px 0' }}>
                                <strong>Low Overlap (0-10%):</strong>
                                <ul style={{ margin: '10px 0', paddingLeft: '20px' }}>
                                    <li>Distinct semantic clusters</li>
                                    <li>Lower storage overhead</li>
                                    <li>Risk of losing context</li>
                                </ul>
                            </div>
                            <div style={{ background: 'white', padding: '20px', borderRadius: '10px' }}>
                                <strong>High Overlap (20-30%):</strong>
                                <ul style={{ margin: '10px 0', paddingLeft: '20px' }}>
                                    <li>Better context continuity</li>
                                    <li>Higher vector correlation</li>
                                    <li>More storage required</li>
                                </ul>
                            </div>
                        </div>
                        <div style={{ background: '#ecf0f1', padding: '30px', borderRadius: '15px' }}>
                            <h3 style={{ color: '#c0392b', marginBottom: '20px' }}>📏 Dimension Trade-offs</h3>
                            <div style={{ background: 'white', padding: '20px', borderRadius: '10px', margin: '15px 0' }}>
                                <strong>Lower Dimensions:</strong>
                                <ul style={{ margin: '10px 0', paddingLeft: '20px' }}>
                                    <li>Faster processing</li>
                                    <li>Less precise matching</li>
                                    <li>Good for broad topics</li>
                                </ul>
                            </div>
                            <div style={{ background: 'white', padding: '20px', borderRadius: '10px' }}>
                                <strong>Higher Dimensions:</strong>
                                <ul style={{ margin: '10px 0', paddingLeft: '20px' }}>
                                    <li>More precise semantics</li>
                                    <li>Higher computational cost</li>
                                    <li>Better for complex content</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div style={{ background: '#2c3e50', color: 'white', padding: '30px', borderRadius: '15px', textAlign: 'center' }}>
                        <h2 style={{ color: '#ecf0f1', marginBottom: '20px' }}>🎯 Production Recommendations</h2>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '30px' }}>
                            <div>
                                <div style={{ fontSize: '2rem', marginBottom: '10px' }}>📄</div>
                                <strong>Chunk Size:</strong><br />
                                200-500 tokens<br />
                                <small>Balance context vs precision</small>
                            </div>
                            <div>
                                <div style={{ fontSize: '2rem', marginBottom: '10px' }}>🔗</div>
                                <strong>Overlap:</strong><br />
                                15-25% of chunk size<br />
                                <small>Maintain context bridges</small>
                            </div>
                            <div>
                                <div style={{ fontSize: '2rem', marginBottom: '10px' }}>📊</div>
                                <strong>Dimensions:</strong><br />
                                768-1536 typical<br />
                                <small>Match your model's output</small>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Navigation Bar */}
                <div className="navigation">
                    <button 
                        className="nav-btn" 
                        onClick={() => changeSlide(-1)} 
                        disabled={currentSlideIndex === 0}>
                        ❮ Previous
                    </button>
                    <span className="slide-counter">
                        <span>{currentSlideIndex + 1}</span> / <span>{totalSlides}</span>
                    </span>
                    <button 
                        className="nav-btn" 
                        onClick={() => changeSlide(1)} 
                        disabled={currentSlideIndex === totalSlides - 1}>
                        Next ❯
                    </button>
                </div>

            </div>
        </div>
    );
};

export default RAGvectorization;
