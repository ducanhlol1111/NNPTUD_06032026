module.exports = {
    data: [
        {
            id: 1,
            title: "Sample Product",
            slug: "sample-product",
            price: 100,
            description: "A brand new sample product",
            category: { id: 1, name: "Sample Category", slug: "sample-category" },
            images: ["https://placehold.co/600x400"],
            creationAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        }
    ],
    users: [
        {
            id: "1",
            username: "admin",
            password: "password123",
            email: "admin@example.com",
            fullName: "Super Admin",
            avatarUrl: "https://i.sstatic.net/l60Hf.png",
            status: true,
            role: "1",
            loginCount: 5,
            timestamp: new Date().toISOString(),
            isDeleted: false
        }
    ],
    roles: [
        {
            id: "1",
            name: "Admin",
            description: "Administrator with full access",
            timestamp: new Date().toISOString(),
            isDeleted: false
        }
    ]
};