export const ERRORS = {
   
    AUTH: {
        INVALID_CREDENTIALS: {
            code: 'AUTH_001',
            message: 'Invalid credentials. Please check your email and password.',
            httpStatus: 401,
        },
        TOKEN_MISSING: {
            code: 'AUTH_002',
            message: 'Authentication token is missing.',
            httpStatus: 401,
        },
        TOKEN_EXPIRED: {
            code: 'AUTH_003',
            message: 'Authentication token has expired.',
            httpStatus: 401,
        },
        INSUFFICIENT_ROLE: {
            code: 'AUTH_004',
            message: 'Insufficient permissions to perform this action.',
            httpStatus: 403,
        },
    },


    VALIDATION: {
        REQUIRED_FIELD: {
            code: 'VAL_001',
            message: 'The field "{field}" is required.',
            httpStatus: 400,
        },
        INVALID_TYPE: {
            code: 'VAL_002',
            message: 'Invalid type for "{field}". Expected {expected}.',
            httpStatus: 400,
        },
        TOO_SHORT: {
            code: 'VAL_003',
            message: 'The field "{field}" must be at least {min} characters long.',
            httpStatus: 400,
        },
        TOO_LONG: {
            code: 'VAL_004',
            message: 'The field "{field}" must be at most {max} characters long.',
            httpStatus: 400,
        },
        INVALID_FORMAT: {
            code: 'VAL_005',
            message: 'The field "{field}" has an invalid format.',
            httpStatus: 400,
        },
    },


    NOT_FOUND: {
        RESOURCE_NOT_FOUND: {
            code: 'NOT_001',
            message: '{resource} not found.',
            httpStatus: 404,
        },
        USER_NOT_FOUND: {
            code: 'NOT_002',
            message: 'User with id "{id}" not found.',
            httpStatus: 404,
        },
    },

}