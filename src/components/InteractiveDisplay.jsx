import React from 'react';
import '../styles/InteractiveDisplay.css';

const InteractiveDisplay = () => {
    return (
        <section id="core-engine" className="interactive-display">
            <div className="container interactive-container">
                <h2 className="interactive-title">The Core Engine</h2>
                <div className="interactive-engine group">
                    <div className="engine-glow"></div>
                    <img 
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3aQIe5w-5ysxfkg5-aG_D_YOHp00NUk07ZBIbdn_LQS-jS1KVucZP2iDIF5YIilFa_L3r4j22meooDNCo0H1I1elUNDzr5TFn61KXYDdZvizfOQydaRnNqLgFR6vpN_c-0YQBpwZCOjDbo8fZgCUwYkqM2XXm3m9MxTmVFlRs7-pm-YHbjTf9pQmTSehgeL9E1tsCbM85gcoUDD6QABP-_zlV8f0jODa9wbLgEYfwuA1NUs9CGTafvKZVG36ddNqDO1LcN1Yz5rb7" 
                        alt="Deconstructed view of high-tech headphone components" 
                        className="engine-img"
                    />
                    
                    <div className="glass-card popover driver-popover">
                        <span className="popover-label">DRIVER</span>
                        <span className="popover-value">50mm Beryllium</span>
                    </div>
                    
                    <div className="glass-card popover mic-popover">
                        <span className="popover-label">MIC</span>
                        <span className="popover-value">Studio Grade Uni-Dir</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default InteractiveDisplay;
