const request = require('supertest');
const app = require('../../index');
const db = require('../../models');
const { USER_ROLES } = require('../../enums/roles.enum');

describe('Members API tests', () => {
    beforeAll(async () => {
        await db.sequelize.authenticate();
    });

    afterAll(async () => {
        await db.sequelize.close();
    });

    it('should return member details successfully', async () => {
        let user;

        try {
            user = await db.User.create({
                first_name: 'Demo',
                last_name: 'User',
                email: 'demouser@gmail.com',
                contact_number: '032423423'
            });

            const response = await request(app)
                .get(`/api/members/${user.id}}`);

            expect(response.status).toBe(200);
            expect(response.body.status).toBe(true);
            expect(response.body.data.id).toBe(user.id);

        } finally {
            if (user) await user.destroy();
        }
    });

    it('should user become member successfully', async () => {
        let user;

        try {
            user = await db.User.create({
                first_name: 'Demo',
                last_name: 'User',
                email: 'demouser@gmail.com',
                contact_number: '032423423'
            });

            const response = await request(app)
                .post(`/api/members/become/${user.id}`);

            user = await db.User.findByPk(user.id);

            expect(response.status).toBe(200);
            expect(response.body.status).toBe(true);
            expect(response.body.message).toBe('Member became successfully');
            expect(user.role).toBe(USER_ROLES.MEMBER);

        } finally {
            if (user) await user.destroy();
        }
    });
});