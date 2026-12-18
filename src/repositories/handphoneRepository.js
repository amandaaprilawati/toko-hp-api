const prisma = require('../db');

// Kolom yang dikirim ke klien. created_at sengaja tidak ikut.
const kolom = {
  id: true,
  user_id: true,
  merek: true,
  tipe: true,
  ram_gb: true,
  harga: true,
  stok: true,
};

// mapRow mengubah tipe dari Prisma menjadi bentuk JSON yang ramah klien:
// Decimal -> angka biasa, tanggal -> teks YYYY-MM-DD.
function mapRow(row) {
  if (!row) return row;
  return {
    ...row,
    harga: row.harga === null ? null : Number(row.harga),
  };
}

// Selalu dibatasi user_id, supaya pengguna hanya melihat datanya sendiri.
function buildWhere(userId, q) {
  const where = { user_id: userId };
  if (q) where.tipe = { contains: q, mode: 'insensitive' };
  return where;
}

async function create(data) {
  return mapRow(await prisma.handphone.create({ data, select: kolom }));
}

async function findAllByUser(userId, q, limit, offset) {
  const rows = await prisma.handphone.findMany({
    where: buildWhere(userId, q),
    orderBy: { id: 'desc' },
    take: limit,
    skip: offset,
    select: kolom,
  });
  return rows.map(mapRow);
}

async function countByUser(userId, q) {
  return prisma.handphone.count({ where: buildWhere(userId, q) });
}

async function findById(id) {
  return mapRow(await prisma.handphone.findUnique({ where: { id }, select: kolom }));
}

async function update(id, data) {
  return mapRow(await prisma.handphone.update({ where: { id }, data, select: kolom }));
}

async function remove(id) {
  await prisma.handphone.delete({ where: { id } });
}
module.exports = { create, findAllByUser, countByUser, findById, update, remove };
