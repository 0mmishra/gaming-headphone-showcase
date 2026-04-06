import React from 'react';
import '../styles/TechnicalSpecs.css';

const TechnicalSpecs = () => {
    return (
        <section id="tech-specs" className="tech-specs">
            <div className="specs-container">
                <h2 className="specs-title">Technical Specifications</h2>
                <div className="specs-table-wrapper">
                    <table className="specs-table">
                        <tbody>
                            <tr className="spec-row">
                                <td className="spec-label">Frequency Response</td>
                                <td className="spec-value">10Hz - 40,000Hz (Hi-Res Audio Certified)</td>
                            </tr>
                            <tr className="spec-row alt-row">
                                <td className="spec-label">Impedance</td>
                                <td className="spec-value">32 Ohms @ 1kHz</td>
                            </tr>
                            <tr className="spec-row">
                                <td className="spec-label">Sensitivity</td>
                                <td className="spec-value">115dB SPL/mW</td>
                            </tr>
                            <tr className="spec-row alt-row">
                                <td className="spec-label">Microphone Type</td>
                                <td className="spec-value">Detachable Hyper-Clear Cardioid</td>
                            </tr>
                            <tr className="spec-row">
                                <td className="spec-label">Weight</td>
                                <td className="spec-value">285g (Ultra-Light Chassis)</td>
                            </tr>
                            <tr className="spec-row alt-row">
                                <td className="spec-label">Connectivity</td>
                                <td className="spec-value">2.4GHz Wireless, Bluetooth 5.3, 3.5mm Analog</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    );
};

export default TechnicalSpecs;
