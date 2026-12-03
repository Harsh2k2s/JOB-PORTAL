//yaha se mere ko ek data UI generate hoke milega

const DataUriParser = require("datauri/parser.js");
const path = require("path");

const getDataUri=(file)=>{ //file ka jo bhi path aayega,usko yaha pe bhejunga aur usko convert karke wo return karega 
    const parser=new DataUriParser();
    const extName=path.extname(file.originalname).toString();
    return parser.format(extName,file.buffer)
}

module.exports = getDataUri;
