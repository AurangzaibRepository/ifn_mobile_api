const request = require('supertest');
const app = require('../../index');
const db = require('../../models');

describe('Blog API tests', () => {
    beforeAll(async () => {
        await db.sequelize.authenticate();
    });

    afterAll(async () => {
        await db.sequelize.close();
    });
    
    it('should return blogs successfully', async () => {
        const response = await request(app)
            .get('/api/blogs/listing/1');

        expect(response.status).toBe(200);
        expect(response.body.status).toBe(true);
        expect(Array.isArray(response.body.data)).toBe(true);
    });

    it('should return blog details successfully', async () => {
        let blog;

        try {
            blog = await db.Blog.create({
                title: 'Test blog',
                text: 'Test blog description',
                banner: 'blog.jpeg'
            });

            const response = await request(app)
                .get(`/api/blogs/${blog.id}`);

            expect(response.status).toBe(200);
            expect(response.body.status).toBe(true);
            expect(response.body.data.title).toBe('Test blog');

        } finally {
            if (blog) await blog.destroy();
        }
    });
});