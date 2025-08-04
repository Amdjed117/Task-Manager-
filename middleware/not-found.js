
const notfound = (req , res ) => {
 res.status(404).send({msg:"route not found"})
}
module.exports = notfound