export default function(err, req, res, next){
  if(err.name !== 'TaskError')
    return next(err);

  const message = err.message;
  const statusCode = err.statusCode
  return res.status(statusCode).json({
    success: false,
    message
  })
}