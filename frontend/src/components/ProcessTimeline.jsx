import { motion } from 'framer-motion';
import './ProcessTimeline.css';

const ProcessTimeline = ({ ganttChart }) => {
    if (!ganttChart || ganttChart.length === 0) {
        return <div className="no-data">No timeline data available</div>;
    }

    // Dynamic color generation for unlimited processes (Pastel palette)
    const generateProcessColor = (pid) => {
        const predefinedColors = {
            1: '#93c5fd',   // Pastel Sky Blue
            2: '#86efac',   // Pastel Mint Green
            3: '#c4b5fd',   // Pastel Lavender
            4: '#fdba74',   // Pastel Peach
            5: '#f9a8d4',   // Pastel Blossom Pink
            6: '#67e8f9',   // Pastel Aqua Cyan
            7: '#fde047',   // Pastel Butter Yellow
            8: '#a5b4fc',   // Pastel Periwinkle
        };

        // Use predefined colors for first 8 processes
        if (predefinedColors[pid]) {
            return predefinedColors[pid];
        }

        // Generate unique pastel colors for additional processes using HSL
        const hue = ((pid - 1) * 137.5) % 360; // Golden angle for distribution
        const saturation = 65 + (pid % 3) * 5; // 65-75%
        const lightness = 78 + (pid % 2) * 4;  // 78-82% (soft pastel)

        return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
    };

    const maxTime = Math.max(...ganttChart.map(item => item.end));

    // Calculate dynamic width: minimum 800px or 40px per time unit (whichever is larger)
    const dynamicWidth = Math.max(800, maxTime * 40);
    const containerStyle = {
        width: `${dynamicWidth}px`
    };

    return (
        <div className="process-timeline">
            <div className="timeline-container" style={containerStyle}>
                {ganttChart.map((item, index) => {
                    const width = ((item.end - item.start) / maxTime) * 100;
                    const left = (item.start / maxTime) * 100;
                    const color = generateProcessColor(item.pid);

                    return (
                        <motion.div
                            key={index}
                            className="timeline-block"
                            style={{
                                left: `${left}%`,
                                width: `${width}%`,
                                background: color,
                            }}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ delay: index * 0.1, duration: 0.3 }}
                        >
                            <div className="block-label">
                                <span className="block-pid">P{item.pid}</span>
                                <span className="block-time">{item.start}-{item.end}</span>
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            <div className="timeline-axis" style={containerStyle}>
                {Array.from({ length: maxTime + 1 }, (_, i) => (
                    <div key={i} className="axis-tick" style={{ flex: '0 0 auto' }}>
                        <span>{i}</span>
                    </div>
                ))}
            </div>

            <div className="timeline-legend">
                {Array.from(new Set(ganttChart.map(item => item.pid)))
                    .sort((a, b) => a - b)
                    .map((pid) => (
                        <div key={pid} className="legend-item">
                            <div className="legend-color" style={{ background: generateProcessColor(pid) }}></div>
                            <span>Process {pid}</span>
                        </div>
                    ))}
            </div>
        </div>
    );
};

export default ProcessTimeline;
