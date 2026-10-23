
const multer  = require('multer')
const storage=multer.memoryStorage();  //yaha se aapko ek storage mil jaayega

const singleUpload=multer({storage}).single("file");//iss multer function ke andar ham storage ko provide karenge
module.exports = { singleUpload };