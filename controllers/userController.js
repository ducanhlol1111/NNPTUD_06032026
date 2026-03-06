const { users: initialUsers } = require('../utils/data');
let users = [...(initialUsers || [])];
let userIdCounter = users.length > 0 ? Math.max(...users.map(u => parseInt(u.id) || 0)) + 1 : 1;

exports.create = (req, res) => {
    const { username, password, email, fullName, avatarUrl, status, role, loginCount } = req.body;

    if (!username || !password || !email) {
        return res.status(400).json({ error: 'Username, password and email are required' });
    }

    if (users.find(u => (u.username === username) && !u.isDeleted)) {
        return res.status(400).json({ error: 'Username must be unique' });
    }

    if (users.find(u => (u.email === email) && !u.isDeleted)) {
        return res.status(400).json({ error: 'Email must be unique' });
    }

    const newUser = {
        id: String(userIdCounter++),
        username,
        password,
        email,
        fullName: fullName || "",
        avatarUrl: avatarUrl || "https://i.sstatic.net/l60Hf.png",
        status: status !== undefined ? status : false,
        role: role || null,
        loginCount: loginCount && loginCount >= 0 ? loginCount : 0,
        timestamp: new Date(),
        isDeleted: false
    };

    users.push(newUser);
    res.status(201).json(newUser);
};

exports.getAll = (req, res) => {
    res.status(200).json(users.filter(u => !u.isDeleted));
};

exports.getById = (req, res) => {
    const user = users.find(u => u.id === req.params.id && !u.isDeleted);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.status(200).json(user);
};

exports.update = (req, res) => {
    const index = users.findIndex(u => u.id === req.params.id && !u.isDeleted);
    if (index === -1) return res.status(404).json({ message: 'User not found' });

    if (req.body.username && req.body.username !== users[index].username) {
        if (users.find(u => u.username === req.body.username && !u.isDeleted)) {
            return res.status(400).json({ error: 'Username must be unique' });
        }
    }

    if (req.body.email && req.body.email !== users[index].email) {
        if (users.find(u => u.email === req.body.email && !u.isDeleted)) {
            return res.status(400).json({ error: 'Email must be unique' });
        }
    }

    users[index] = { ...users[index], ...req.body, id: users[index].id, timestamp: users[index].timestamp };
    res.status(200).json(users[index]);
};

exports.softDelete = (req, res) => {
    const user = users.find(u => u.id === req.params.id && !u.isDeleted);
    if (!user) return res.status(404).json({ message: 'User not found' });

    user.isDeleted = true;
    res.status(200).json({ message: 'User deleted successfully' });
};

exports.enableUser = (req, res) => {
    const { email, username } = req.body;
    const user = users.find(u => u.email === email && u.username === username && !u.isDeleted);
    if (!user) return res.status(404).json({ message: 'Invalid credentials or user not found' });

    user.status = true;
    res.status(200).json({ message: 'User enabled successfully', user });
};

exports.disableUser = (req, res) => {
    const { email, username } = req.body;
    const user = users.find(u => u.email === email && u.username === username && !u.isDeleted);
    if (!user) return res.status(404).json({ message: 'Invalid credentials or user not found' });

    user.status = false;
    res.status(200).json({ message: 'User disabled successfully', user });
};
