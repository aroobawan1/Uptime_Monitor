const path = require('path');
const cors = require('cors');
const express = require('express');
const sessions = require('express-session');
const pool = require('./database/db');
const { addUser, signUpUserCol } = require('./database/signUp');
const { addMonitor, monitorsList, updateMonitor } = require('./database/monitor');
const { userLogin } = require('./database/login');
const { sessionInformation } = require('./database/session');
const { startMonitoring, stopInterval } = require('./monitors/checkMonitor');
const { lambdaUrl } = require('./lambdaUrl');require('dotenv').config({ path: path.resolve(__dirname, '.env') });

const app = express();
const port = 3000;
app.use(cors());

app.use(express.json());

app.use(
    sessions({
        secret: process.env.SECRET_KEY,
        saveUninitialized: false,
        resave: false,

        cookie: ({
            maxAge: 60 * 60 * 1000,
        })
    })
);

app.get('/db', async (req, res) => {
    try {
        const result = await pool.query('SELECT current_user');
        res.json({
            success: true,
            time: result.rows[0],
        });
    } catch (err) {
        res.json({
            success: false,
            error: err.message
        });
    }
});

app.post('/userSignup', async (req, res) => {
    try {
        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            console.error("one of the above missing");
            return res.json({
                success: false,
                error: "Missing username or password or email"
            });
        }
        if (!email.includes("@") || !email.includes("")) {
            return res.status(400).json({
                error: "Invalid email address"
            });
        }
        if (password.length < 8) {
            return res.status(400).json({
                error: "Password must be 8 characters long"
            });
        }
        await addUser(username, email, password);
        res.json({
            success: true,
            message: "User created"
        })
    } catch (err) {
        res.json({
            success: false,
            error: err.message
        })
    };
})

app.post('/userLogin', async (req, res) => {
    try {
        const { username, password } = req.body;
        if (!username || !password) {
            return res.json({
                success: false,
                error: "Missing username or password"
            });
        }
        const valid = await userLogin(username, password);
        console.log(username, password);

        const ok = await sessionInformation(username);

        if (valid) {
            req.session.user = { id: ok };
            console.log(req.session);
            console.log("Done Login", ok);

            return res.json({
                success: true,
                message: "User login done"
            })
        } else {
            console.log("failed login");

            return res.json({
                success: false,
                error: "Login failed"
            });
        }
    } catch (err) {
        return res.json({
            success: false,
            error: err.message
        });
    }
});
app.get('/session', (req, res) => {
    console.log(req.session);
    res.json(req.session);
});

app.post('/Dashboard', async (req, res) => {
    const { url } = req.body;
    let monitorStatus = req.body.status || 'ACTIVE';

    if (!url) {
        return res.json({
            success: false,
            error: "missing url or status"
        });
    }

    try {
        const timeTaken = await lambdaUrl(url);
        if (!timeTaken.success) {
            monitorStatus = 'INACTIVE';
            await addMonitor(url, 'N/A', monitorStatus);
            return res.status(400).json({
                success: false,
                error: "Invalid monitor URL",
                status: monitorStatus
            });
        }
        await addMonitor(url, timeTaken.duration , monitorStatus);

        return res.json({
            success: true,
            message: "Monitor Created",
            time: timeTaken
        });
    } catch (err) {
        return res.json({
            success: false,
            error: err.message
        });
    }
});

app.post('/stopMonitor', async (req, res) => {
    const { url } = req.body;
    const stop = stopInterval(url);

    if (!stop) {
        return res.status(404).json({
            success: false,
            error: "Monitor is not running"
        });
    }
    await updateMonitor("INACTIVE", url);

    return res.json({
        success: true,
        message: "Monitor Stopped",
        status: "INACTIVE"
    });
});

app.post('/startMonitor', async (req, res) => {
    const { url } = req.body;

    if (!url) {
        return res.json({
            success: false,
            error: "URL is required"
        });
    }

    try {
        const timeTaken = await startMonitoring(url);
        if (!timeTaken) {
            return res.status(400).json({
                success: false,
                error: "Invalid monitor URL"
            });
        }
        await updateMonitor("ACTIVE", url);

        return res.json({
            success: true,
            message: "Monitor Started",
            status: "ACTIVE",
            time: timeTaken
        });
    } catch (err) {
        return res.json({
            success: false,
            error: err.message
        });
    }
});

app.get('/monitors', async (req, res) => {
    try {
        const monitors = await monitorsList();
        return res.json({
            success: true,
            monitors
        });
    } catch (err) {
        return res.json({
            success: false,
            error: err.message
        });
    }
});


async function startServer() {
    await signUpUserCol();

    const server = app.listen(port, () => {
        console.log(`Server running on port ${port}`);
    });

    server.on('error', (err) => {
        console.error('Server error:', err);
    });

    server.on('close', () => {
        console.log('Server closed');
    });
}

startServer().catch((err) => {
    console.error('Startup failed:', err);
});

// startServer(); 