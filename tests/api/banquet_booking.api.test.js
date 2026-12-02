const request = require('supertest');
const app = require('../../index');
const db = require('../../models');
const { USER_ROLES } = require('../../enums/roles.enum');

describe('Banquet Booking API tests', () => {
    beforeAll(async () => {
        await db.sequelize.authenticate();
    });

    afterAll(async () => {
        await db.sequelize.close();
    });

    it('should return banquet bookings against userid successfully', async () => {
        let user, banquetBooking;

        try {
            user = await db.User.create({
                first_name: 'Demo',
                last_name: 'User',
                email: 'demouser@gmail.com',
                contact_number: '009123123'
            });

            banquetBooking = await db.BanquetBooking.create({
                title: 'Test booking',
                booking_date: '2026-01-01',
                amount: 200,
                user_id: user.id 
            });

            const response = await request(app)
                .get(`/api/banquet-bookings/${user.id}`);

            expect(response.status).toBe(200);
            expect(response.body.status).toBe(true);
            expect(Array.isArray(response.body.data)).toBe(true);
            expect(response.body.data[0].id).toBe(banquetBooking.id);
        } finally {
            if (banquetBooking) await banquetBooking.destroy();
            if (user) await user.destroy();
        }
    });

    it('should create banquet booking successfully', async () => {
        let user, banquetBooking;

        try {
            user = await db.User.create({
                first_name: 'Demo',
                last_name: 'User',
                email: 'demouser@gmail.com',
                contact_number: '032423423',
                password: '123456',
                role: USER_ROLES.USER
            });

            const response = await request(app)
                .post('/api/banquet-bookings')
                .send({
                    title: 'Test booking',
                    booking_date: '2026-01-01',
                    amount: 300,
                    user_id: user.id
                });

            banquetBooking = await db.BanquetBooking.findOne({
                where: {
                    title: 'Test booking',
                    user_id: user.id
                }
            });

            expect(response.status).toBe(200);
            expect(response.body.status).toBe(true);
            expect(response.body.message).toBe('Booking created successfully');
            expect(banquetBooking).not.toBeNull();
        } finally {
            if (banquetBooking) await banquetBooking.destroy();
            if (user) await user.destroy();
        }
    });
});