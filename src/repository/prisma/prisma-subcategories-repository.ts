import { SubCategory } from "@prisma/client";
import { SubCategoryRepository } from "../subcategories-repository";
import { prisma } from "../../lib/prisma";

export class PrismaSubCategoryRepository implements SubCategoryRepository {
    async findById(id: string): Promise<SubCategory | null> {
        const subCategory = await prisma.subCategory.findUnique({
            where: { id }
        })
        return subCategory
    }
    async findAllByCategory(categoryId: string): Promise<SubCategory[]> {
        return await prisma.subCategory.findMany({
            where: { categoryId }
        })
    }
}