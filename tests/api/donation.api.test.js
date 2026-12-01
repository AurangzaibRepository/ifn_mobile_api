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
});