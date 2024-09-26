/* eslint-disable max-classes-per-file */
export class NotImplemented extends Error {
    constructor() {
        super('Not Implemented')
    }
}

export class NotFound extends Error {
    constructor(message = 'Not Found') {
        super(message)
    }
}

export class Forbidden extends Error {
    constructor(msg = 'Forbidden') {
        super(msg)
    }
}

export class BadRequest extends Error {
    constructor(msg = 'Bad Request') {
        super(msg)
    }
}

export class MethodNotAvailable extends Error {
    constructor(method = '', error = '') {
        super(`Method ${method} not available, error: ${error}`)
    }
}

export class ServiceNotAvailable extends Error {
    constructor(serviceName = '', error = '') {
        super(`Service ${serviceName} not available, error: ${error}`)
    }
}

export class Unauthorized extends Error {
    constructor(msg = 'Unauthorized') {
        super(msg)
    }
}
