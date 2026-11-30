import { InvariantError } from '../exceptions/index.js'

const validate = (schema) => (req, res, next) => {
  const { error } = schema.validate(req.body);
  
  if(error){
    return next(new InvariantError(error.details[0].message));
  }
  return next();
}

export default validate;