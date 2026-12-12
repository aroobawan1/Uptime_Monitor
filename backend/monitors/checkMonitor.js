const { performance } = require('node:perf_hooks');

const intervals = new Map();

function normalizeUrl(input) {
    if (typeof input !== 'string') {
        return null;
    }

    const trimmed = input.trim();
    if (!trimmed) {
        return null;
    }

    if (!/^https?:\/\//i.test(trimmed)) {
        return `https://${trimmed}`;
    }

    return trimmed;
}

async function checkMonitor(input) {
    const normalizedInput = normalizeUrl(input);

    if (!normalizedInput) {
        console.log('Invalid monitor URL: ', input);
        return null;
    }

    try {
        new URL(normalizedInput);
    } catch {
        console.log('Invalid monitor URL: ', input);
        return null;
    }

    const start = performance.now();

    try {
        const response = await fetch(normalizedInput, {
            method: 'GET',
        });

        const end = performance.now();
        const totalTime = ((end - start) / 1000).toFixed(3);
        console.log('backend monitor (local): ', response.status, totalTime);
        return totalTime;
    } catch (error) {
        console.log('error 400 code: ', error);
        return null;
    }
}

async function startMonitoring(input) {
    const timeTaken = await checkMonitor(input);

    if (!timeTaken) {
        return null;
    }

    const interval = setInterval(() => {
        checkMonitor(input);
    }, 60000);

    intervals.set(input, interval);

    return timeTaken;
}

function stopInterval(input) {
    const interval = intervals.get(input);

    if (!interval) {
        return false;
    }
    clearInterval(interval);
    intervals.delete(input);
    return true;
}

module.exports = { startMonitoring, stopInterval };