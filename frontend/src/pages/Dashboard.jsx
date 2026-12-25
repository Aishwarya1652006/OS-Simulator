import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Dashboard.css';

const Dashboard = () => {
    const modules = [
        {
            id: 'cpu-scheduler',
            title: 'CPU Scheduling Techniques',
            description: 'Visualize, simulate, and compare CPU scheduling algorithms (FCFS, SJF, Priority, Round Robin) with interactive Gantt charts, performance metrics, and step-by-step AI explanations.',
            icon: '⚙️',
            gradient: 'var(--gradient-primary)',
            path: '/cpu-scheduler'
        }
    ];

    return (
        <div className="dashboard">
            <header className="dashboard-header">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <h1 className="dashboard-title">
                        <span className="title-gradient">CPU Scheduling Simulator</span>
                    </h1>
                    <p className="dashboard-subtitle">
                        Interactive Operating System CPU Scheduling Techniques Visualizer
                    </p>
                </motion.div>
            </header>

            <main className="dashboard-main container">
                <motion.div
                    className="modules-grid"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                >
                    {modules.map((module, index) => (
                        <motion.div
                            key={module.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 + index * 0.1, duration: 0.4 }}
                        >
                            <Link to={module.path} className="module-card">
                                <div className="module-icon" style={{ background: module.gradient }}>
                                    <span>{module.icon}</span>
                                </div>
                                <div className="module-content">
                                    <h2 className="module-title">{module.title}</h2>
                                    <p className="module-description">{module.description}</p>
                                </div>
                                <div className="module-arrow">Launch Simulator →</div>
                            </Link>
                        </motion.div>
                    ))}
                </motion.div>

                <motion.section
                    className="features-section"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                >
                    <h2>Key Features</h2>
                    <div className="features-grid">
                        <div className="feature-card">
                            <h3>📊 Real-time Visualization</h3>
                            <p>Watch processes execute step-by-step with interactive Gantt charts, ready queues, and timeline state diagrams</p>
                        </div>
                        <div className="feature-card">
                            <h3>🎓 Educational Explanations</h3>
                            <p>Learn with detailed explanations of every CPU scheduling decision, preemption, and algorithm choice</p>
                        </div>
                        <div className="feature-card">
                            <h3>📈 Performance Metrics</h3>
                            <p>Analyze waiting time, turnaround time, response time, throughput, and CPU utilization in real time</p>
                        </div>
                        <div className="feature-card">
                            <h3>🎯 Multi-Algorithm Comparison</h3>
                            <p>Run all 4 algorithms simultaneously with custom workloads and get intelligent workload recommendations</p>
                        </div>
                    </div>
                </motion.section>
            </main>

            <footer className="dashboard-footer">
                <p>CPU Scheduling Simulator</p>
            </footer>
        </div>
    );
};

export default Dashboard;
