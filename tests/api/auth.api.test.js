const request = require('supertest');
const app = require('../../index');
const db = require('../../models');

describe('Auth API tests', () => {
    beforeAll(async () => {
        await db.sequelize.authenticate();
    });

    afterAll(async () => {
        await db.sequelize.close();
    });

    it('should user register successfully', async () => {
        let user;

        try {
            const response = await request(app)
                .post('/api/auth/register')
                .send({
                    first_name: 'Demo',
                    last_name: 'User',
                    email: 'demouser@gmail.com',
                    password: '00912312321'
                });
            user = await db.User.findOne({
                where: {
                    email: 'demouser@gmail.com'
                }
            });

            expect(response.status).toBe(200);
            expect(response.body.status).toBe(true);
            expect(response.body.message).toBe('Registration done successfully');
            expect(user).not.toBeNull();
        } finally {
            if (user) await user.destroy();
        }
    });

    it('should user login successfully', async () => {
        let user;

        try {
            user = await db.User.create({
                first_name: 'Demo',
                last_name: 'User',
                email: 'demouser@gmail.com',
                password: '12345678'
            });

            const response = await request(app)
                .post('/api/auth/login')
                .send({
                    email: 'demouser@gmail.com',
                    password: '12345678'
                });
            
            expect(response.status).toBe(200);
            expect(response.body.status).toBe(true);
            expect(response.body.data).not.toBeNull();
            expect(response.body.data.id).toBe(user.id);
            expect(response.body.data.email).toBe(user.email);
        } finally {
            if (user) await user.destroy();
        }
    });
});