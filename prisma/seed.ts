const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  await prisma.student.create({
    data: {
      firstName: 'Rinrada',
      lastName: 'Wandee',
      major: 'Computer Science',
      faculty: 'Science',
      email: 'Rinrada@gmail.com',
      phone: '0812345678',
    },
  });
  console.log('✅ Seeded 1 student successfully');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding data:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
