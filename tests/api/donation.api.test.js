const request = require('supertest');
const app = require('../../index');
const db = require('../../models');

describe('Donations API tests', () => {
    beforeAll(async () => {
        await db.sequelize.authenticate();
    });

    afterAll(async () => {
        await db.sequelize.close();
    });

    it('should return donations successfully', async () => {
        const response = await request(app)
            .get('/api/donations/listing/1');

        expect(response.status).toBe(200);
        expect(response.body.status).toBe(true);
        expect(Array.isArray(response.body.data)).toBe(true);
    });

    it('should return donation details successfully', async () => {
        let donation;

        try {
            donation = await db.Donation.create({
                title: 'Test donation',
                description: 'Test donation',
                goal: 200,
                start_date: '2026-01-01',
                end_date: '2026-02-10'
            });

            const response = await request(app)
                .get(`/api/donations/${donation.id}`);

            expect(response.status).toBe(200);
            expect(response.body.status).toBe(true);
            expect(response.body.data.id).toBe(donation.id);

        } finally {
            if (donation) await donation.destroy();
        }
    });

    it('should make donation successfully', async () => {
        let user, donation, donationContribution;

        try {
            user = await db.User.create({
                firstName: 'Demo',
                lastName: 'User'
            });
            
            donation = await db.Donation.create({
                title: 'Test donation',
                description: 'Test donation',
                goal: 200,
                start_date: '2026-01-01',
                end_date: '2026-02-10'
            });

            const response = await request(app)
                .post('/api/donations/make-donation')
                .send({
                    donation_id: donation.id,
                    amount: 200,
                    user_id: user.id,
                    first_name: 'Demo',
                    last_name: 'User',
                    email: 'demouser@gmail.com'
                });

            donationContribution = await db.DonationContribution.findOne({
                where: {
                    donation_id: donation.id,
                    user_id: user.id
                }
            });

            expect(response.status).toBe(200);
            expect(response.body.status).toBe(true);
            expect(response.body.message).toBe('Donation made successfully');
            expect(donationContribution.donation_id).toBe(donation.id);

        } finally {
            if (donationContribution) await donationContribution.destroy();
            if (donation) await donation.destroy();
            if (user) await user.destroy();
        }
    });
});