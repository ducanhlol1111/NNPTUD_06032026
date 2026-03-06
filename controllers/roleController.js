const { roles: initialRoles } = require('../utils/data');
let roles = [...(initialRoles || [])];
let roleIdCounter = roles.length > 0 ? Math.max(...roles.map(r => parseInt(r.id) || 0)) + 1 : 1;

exports.create = (req, res) => {
    const { name, description } = req.body;

    if (!name) {
        return res.status(400).json({ error: 'Name is required' });
    }

    if (roles.find(r => r.name === name && !r.isDeleted)) {
        return res.status(400).json({ error: 'Role name must be unique' });
    }

    const newRole = {
        id: String(roleIdCounter++),
        name,
        description: description || "",
        timestamp: new Date(),
        isDeleted: false
    };

    roles.push(newRole);
    res.status(201).json(newRole);
};

exports.getAll = (req, res) => {
    res.status(200).json(roles.filter(r => !r.isDeleted));
};

exports.getById = (req, res) => {
    const role = roles.find(r => r.id === req.params.id && !r.isDeleted);
    if (!role) return res.status(404).json({ message: 'Role not found' });
    res.status(200).json(role);
};

exports.update = (req, res) => {
    const index = roles.findIndex(r => r.id === req.params.id && !r.isDeleted);
    if (index === -1) return res.status(404).json({ message: 'Role not found' });

    // Prevent duplicate names on update
    if (req.body.name && req.body.name !== roles[index].name) {
        if (roles.find(r => r.name === req.body.name && !r.isDeleted)) {
            return res.status(400).json({ error: 'Role name must be unique' });
        }
    }

    roles[index] = { ...roles[index], ...req.body, id: roles[index].id, timestamp: roles[index].timestamp };
    res.status(200).json(roles[index]);
};

exports.softDelete = (req, res) => {
    const role = roles.find(r => r.id === req.params.id && !r.isDeleted);
    if (!role) return res.status(404).json({ message: 'Role not found' });

    role.isDeleted = true;
    res.status(200).json({ message: 'Role deleted successfully' });
};

// Exporting array for reference if needed elsewhere
exports.roles = roles;
