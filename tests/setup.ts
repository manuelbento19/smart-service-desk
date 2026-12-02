import { beforeEach, afterAll } from "vitest";
import { prisma } from "../src/lib/prisma";

beforeEach(async () => {
  await prisma.complaint.deleteMany();

  await prisma.user.deleteMany();
});

afterAll(async () => {
  await prisma.$disconnect();
});
