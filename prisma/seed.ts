import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding database...')

  await prisma.product.createMany({
    data: [
      {
        title: '示例商品 A',
        description: '这是示例商品 A 的描述。',
        price: 99.99,
        currency: 'CNY',
      },
      {
        title: '示例商品 B',
        description: '这是示例商品 B 的描述。',
        price: 49.5,
        currency: 'CNY',
      }
    ],
    skipDuplicates: true,
  })

  const user = await prisma.user.upsert({
    where: { email: 'demo@local' },
    update: {},
    create: {
      email: 'demo@local',
      name: 'Demo User'
    }
  })

  console.log('Seeding finished.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
