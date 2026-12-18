const handphoneRepository = require('../repositories/handphoneRepository');
const { normalizePagination } = require('../utils/pagination');
const { validate } = require('../utils/validate');
const { NotFoundError, ForbiddenError } = require('../errors');

// Aturan tiap kolom. Samakan dengan schema.prisma.
const aturan = {
  merek: { tipe: 'teks', wajib: true, max: 50 },
  tipe: { tipe: 'teks', wajib: true, max: 100 },
  ram_gb: { tipe: 'bulat', wajib: true, min: 1 },
  harga: { tipe: 'angka', wajib: true, min: 0, max: 9999999999.99 },
  stok: { tipe: 'bulat', wajib: true, min: 0 },
};

async function list(userId, q, rawPage, rawLimit) {
  const { page, limit } = normalizePagination(rawPage, rawLimit);
  const offset = (page - 1) * limit;

  const data = await handphoneRepository.findAllByUser(userId, q, limit, offset);
  const total = await handphoneRepository.countByUser(userId, q);
  return { data, total, page, limit };
}

// authorizeOwner: datanya harus ada (404) dan milik pengguna yang login (403).
async function authorizeOwner(userId, id) {
  const data = await handphoneRepository.findById(id);
  if (!data) throw new NotFoundError('data tidak ditemukan');
  if (data.user_id !== userId) throw new ForbiddenError('Anda bukan pemilik data ini');
  return data;
}

async function create(userId, body) {
  const data = validate(body, aturan);
  // user_id diambil dari token, bukan dari isian klien
  return handphoneRepository.create({ ...data, user_id: userId });
}

async function update(userId, id, body) {
  await authorizeOwner(userId, id);
  return handphoneRepository.update(id, validate(body, aturan));
}

async function remove(userId, id) {
  await authorizeOwner(userId, id);
  await handphoneRepository.remove(id);
}
module.exports = { list, detail: authorizeOwner, create, update, remove };
