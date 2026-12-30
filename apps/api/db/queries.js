import { prisma } from "../lib/prisma.js";

// ========= CREATE =========
async function createUser({ username, hashedPassword }) {
  return prisma.user.create({
    data: { username, password: hashedPassword },
  });
}

// ========= READ =========
async function getUser({ username }) {
  return prisma.user.findUnique({ where: { username } });
}
async function getUserById({ id }) {
  return prisma.user.findUnique({ where: { id } });
}

// ========= UPDATE =========

// ========= DELETE =========

export default { createUser, getUser, getUserById };
