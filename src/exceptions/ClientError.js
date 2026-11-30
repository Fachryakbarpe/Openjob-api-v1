class ClientError extends Error{
  constructor(message, statusCode = 400){
    super(message);
    this.StatusCode = statusCode;
    this.name = 'ClientError';
  }
}

export default ClientError;