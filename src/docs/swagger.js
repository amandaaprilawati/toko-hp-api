const handphone = require('./handphone'); // sesuaikan nama/path file docs handphone

module.exports = {
  openapi: '3.0.0',
  info: {
    title: 'API Toko HP',
    version: '1.0.0',
  },
  tags: [],
  paths: {},
};

if (handphone.tag) {
  module.exports.tags.push(handphone.tag);
}