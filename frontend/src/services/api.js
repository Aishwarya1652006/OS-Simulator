/**
 * API Service for OS Simulator Backend
 */

import axios from 'axios';

const api = axios.create({
    baseURL: '/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

// CPU Scheduler APIs
export const schedulerAPI = {
    runSimulation: (algorithm, processes, timeQuantum = 4, preemptive = false) =>
        api.post('/scheduler/run', { algorithm, processes, time_quantum: timeQuantum, preemptive }),

    compareAlgorithms: (processes) =>
        api.post('/scheduler/compare', processes),

    getAlgorithms: () =>
        api.get('/scheduler/algorithms'),
};

// Scenario APIs
export const scenarioAPI = {
    list: () =>
        api.get('/scenarios/list'),

    load: (scenarioId) =>
        api.get(`/scenarios/load/${scenarioId}`),

    save: (scenarioData) =>
        api.post('/scenarios/save', scenarioData),
};

export default api;
