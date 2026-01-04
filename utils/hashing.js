// const { hash } = require("bcryptjs")

// exports.doHash = (value, setValue) => {
//     const result = hash(value, saltValue);
//     return result;
// };

const { createHmac } = require('crypto');
const { hash, compare } = require("bcryptjs");

exports.doHash = async (value, saltValue = 12) => {
    return await hash(value, saltValue);
};

exports.doHashValidation = async (value, hashedValue) => {
    return await compare(value, hashedValue);
};

exports.hmacProcess = (value, key) => {
    return createHmac('sha256', key).update(value).digest('hex');
};
