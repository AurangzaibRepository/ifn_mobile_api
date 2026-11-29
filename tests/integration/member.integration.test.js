const { USER_ROLES } = require('../../enums/roles.enum');
const db = require('../../models');
const memberService = require('../../services/member.service');

describe('Member integration tests', () => {
    beforeAll(async () => {
        await db.sequelize.authenticate();
    });

    afterAll(async () => {
        await db.sequelize.close();
    });

    it('should return members successfully', async () => {
        let user, result;

        try {
            user = await db.User.create({
                first_name: 'Demo',
                last_name: 'User',
                email: 'demouser@gmail.com',
                role: USER_ROLES.MEMBER
            });

            result = await memberService.getListing(1);

            expect(result).not.toBeNull();
            expect(result.some(item => item.id === user.id)).toBe(true);
        } finally {
            if (user) await user.destroy();
        }
    });

    it('should return member details against id', async () => {
        let user, result;

        try {
            const user = await db.User.create({
                first_name: 'Demo',
                last_name: 'User',
                email: 'demouser@gmail.com'
            });

            result = await memberService.getDetails(user.id);

            expect(result).not.toBeNull();
            expect(result.id).toBe(user.id);

        } finally {
            if (user) await user.destroy();
            if (result) await result.destroy();
        }
    });

    it('should create user successfully', async () => {
        let result;

        try {
            const data = {
                first_name: 'Demo',
                last_name: 'User',
                email: 'demouser@gmail.com'
            }

            result = await memberService.createUser(data);

            expect(result).not.toBeNull();
            expect(result.email).toBe(data.email);

        } finally {
            if (result) await result.destroy();
        }
    });

    it('should update user successfully', async () => {
        let user;

        try {
            user = await db.User.create({
                first_name: 'Demo',
                last_name: 'User',
                email: 'demouser@gmail.com'
            });

            await memberService.updateUser(user.id, { first_name: 'Demo updated'});
            user = await db.User.findByPk(user.id);

            expect(user.first_name).toBe('Demo updated');
        } finally {
            if (user) await user.destroy();
        }
    });

    it('should make member successfully', async () => {
        let user;

        try {
            user = await db.User.create({
                first_name: 'Demo',
                last_name: 'User',
                email: 'demouser@gmail.com'
            });

            await memberService.makeMember(user.id, {first_name: 'Demo updated'});
            user = await db.User.findByPk(user.id);

            expect(user.first_name).toBe('Demo updated');
            expect(user.role).toBe(USER_ROLES.MEMBER);
        } finally {
            if (user) await user.destroy();
        }
    });
});