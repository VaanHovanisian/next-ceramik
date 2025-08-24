import { hashSync } from "bcrypt";
import { categories, colors, products } from "./constants";
import { prisma } from "./prisma-client";

async function create() {
  await prisma.user.create({
    data: {
      fullName: "Shmavon",
      email: "Shmavon@gmail.com",
      password: hashSync("11111", 10),
      verified: new Date(),
    },
  });

  await prisma.user.create({
    data: {
      fullName: "Patrisia",
      email: "Patrisia@gmail.com",
      password: hashSync("22222", 10),
      verified: new Date(),
      role: "ADMIN",
    },
  });

  await prisma.category.createMany({
    data: categories,
  });

  await prisma.color.createMany({
    data: colors,
  });

  await prisma.product.createMany({
    data: products,
  });

  await prisma.cart.create({
    data: {
      token: "12345",
      totalAmount: 1000,
      id: 1,
    },
  });

  await prisma.cartProduct.create({
    data: {
      quantity: 2,
      cartId: 1,
      productId: 1
    },
  });
}
async function reset() {
  await prisma.$executeRaw`TRUNCATE TABLE "User" RESTART IDENTITY CASCADE`;
  await prisma.$executeRaw`TRUNCATE TABLE "Category" RESTART IDENTITY CASCADE`;
  await prisma.$executeRaw`TRUNCATE TABLE "Product" RESTART IDENTITY CASCADE`;
  await prisma.$executeRaw`TRUNCATE TABLE "Color" RESTART IDENTITY CASCADE`;
  await prisma.$executeRaw`TRUNCATE TABLE "Cart" RESTART IDENTITY CASCADE`;
  await prisma.$executeRaw`TRUNCATE TABLE "CartProduct" RESTART IDENTITY CASCADE`;
}
async function main() {
  try {
    await reset();
    await create();
  } catch (error) {
    console.log(error);
    await prisma.$disconnect();
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.log(error);
    await prisma.$disconnect();
    process.exit(1);
  });