import { PrismaClient, CategoryName, SubCategoryName } from '@prisma/client'

const prisma = new PrismaClient();

async function main(): Promise<void> {
    await seedCategory()
    await seedSubCategory()
}

async function seedCategory(): Promise<void> {
    const categories = Object.values(CategoryName)

    for (const category of categories) {
        await prisma.category.upsert({
            where: { name: category },
            update: {},
            create: { name: category }
        })
    }
}

async function seedSubCategory(): Promise<void> {
    const subCategories = Object.values(SubCategoryName)

    const maintenanceCategory = await prisma.category.findUnique({
        where: { name: CategoryName.MAINTENANCE }
    });

    const cleaningCategory = await prisma.category.findUnique({
        where: { name: CategoryName.CLEANING }
    });

    for (const subCategory of subCategories) {
        const categoryId = subCategory.endsWith("_CLEANING") ? cleaningCategory?.id : maintenanceCategory?.id

        if (categoryId) {
            await prisma.subCategory.upsert({
                where: { name: subCategory },
                update: {},
                create: {
                    name: subCategory,
                    categoryId: categoryId
                }
            })
        }
    }
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
