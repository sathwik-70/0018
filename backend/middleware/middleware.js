
export const mymidware = (req, res, next) => {
  const data = req.body ;
  console.log("data in middleware:", data);
  next();
};

export const middleman =(req,res,next) =>{
    const data = req.body;
    console.log("Iam middleman and this is the data",data);
    next();
}