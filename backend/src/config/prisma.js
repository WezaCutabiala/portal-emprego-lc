const { PrismaClient } = require('@prisma/client');

// Na versão 6, o construtor tradicional funciona perfeitamente local
const prisma = new PrismaClient();

module.exports = prisma;
