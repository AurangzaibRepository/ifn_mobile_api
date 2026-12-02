const { upload } = require('../../utils/file.util');

jest.mock('multer', () => {
    const multer = jest.fn(() => ({
        single: jest.fn(),
        array: jest.fn(),
        fields: jest.fn()
    }));

    multer.diskStorage = jest.fn((options) => options);

    return multer;
});
jest.mock('fs');

describe('File Utilities', () => {
    describe('upload', () => {
        it('Should return middleware function', () => {
            const result = upload('blogs');

            expect(typeof result).toBe('object');
            expect(typeof result.single).toBe('function');
        });
    });
});