const crudDocs = require('./crud');

module.exports = crudDocs({
  tag: 'Toko HP',
  path: 'handphone',
  properties: {
    merek: { type: 'string', maxLength: 50, example: 'Samsung' },
    tipe: { type: 'string', maxLength: 100, example: 'Galaxy A16' },
    ram_gb: { type: 'integer', example: 8 },
    harga: { type: 'number', example: 2999000 },
    stok: { type: 'integer', example: 7 },
  },
  required: ['merek', 'tipe', 'ram_gb', 'harga', 'stok'],
});