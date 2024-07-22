export class MessageError extends Error {
    public readonly status: number
    constructor(message: string, status: number) {
      super('Message error: ' + message)
      this.status = status
    }
  }

  export class MessageNotFound extends MessageError {
    constructor() {
      super('Message not found', 404)
    }
  }