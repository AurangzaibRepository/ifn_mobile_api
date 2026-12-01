const request = require('supertest');
const app = require('../../index');
const db = require('../../models');

describe('Events API tests', () => {
    beforeAll(async () => {
        await db.sequelize.authenticate();
    });

    afterAll(async () => {
        await db.sequelize.close();
    });

    it('should return events successfully', async () => {
        const response = await request(app)
            .get('/api/events/listing/1');

        expect(response.status).toBe(200);
        expect(response.body.status).toBe(true);
        expect(Array.isArray(response.body.data)).toBe(true);
    });

    it('should return event details successfully', async () => {
        let user, event;

        try {
            user = await db.User.create({
                firstName: 'Demo',
                lastName: 'User'
            });

            event = await db.Event.create({
                title: 'Test event1',
                description: 'Test description',
                start_date: '2020-01-01',
                end_date: '2020-01-10',
                createdBy: user.id
            });

            const response = await request(app)
                .get(`/api/events/${event.id}`);

            expect(response.status).toBe(200);
            expect(response.body.status).toBe(true);
            expect(response.body.data.id).toBe(event.id);
        } finally {
            if (event) await event.destroy();
            if (user) await user.destroy();
        }
    });

    it('should register user for event successfully', async () => {
        let user, event, eventRegistration;

        try {
            user = await db.User.create({
                firstName: 'Demo',
                lastName: 'User'
            });

            event = await db.Event.create({
                title: 'Test event1',
                description: 'Test description',
                start_date: '2020-01-01',
                end_date: '2020-01-10',
                createdBy: user.id
            });

            const response = await request(app)
                .post('/api/events/register')
                .send({
                    event_id: event.id,
                    user_id: user.id,
                    first_name: 'Demo',
                    last_name: 'User',
                    email: 'demouser@gmail.com',
                    contact_number: '023432423423'
                });

            eventRegistration = await db.EventRegistration.findOne({
                where: {
                    event_id: event.id
                }
            });

            expect(response.status).toBe(200);
            expect(response.body.status).toBe(true);
            expect(response.body.message).toBe('Registration completed successfully');

        } finally {
            if (eventRegistration) await eventRegistration.destroy();
            if (event) await event.destroy(); 
            if (user) await user.destroy();
        }
    });
});