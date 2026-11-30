import { beforeEach, afterAll } from "vitest";
import { prisma } from "../src/lib/prisma";

beforeEach(async () => {
  console.log("\n--- TEST SETUP ---");
  console.log("NODE_ENV:", process.env.NODE_ENV);
  console.log("DATABASE_URL:", process.env.DATABASE_URL);

  const before = await prisma.complaint.count();
  console.log("Before cleanup:", before);

  const result = await prisma.complaint.deleteMany();

  console.log("Deleted:", result.count);

  const after = await prisma.complaint.count();
  console.log("After cleanup:", after);
});

afterAll(async () => {
  await prisma.$disconnect();
});