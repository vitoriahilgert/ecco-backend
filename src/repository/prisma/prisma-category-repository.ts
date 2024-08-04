import { Category } from "@prisma/client";
import { CategoryRepository } from "../categories-repository";
import { prisma } from "../../lib/prisma";

export class PrismaCategoryRepository implements CategoryRepository {
    async findById(id: string): Promise<Category | null> {
        return await prisma.category.findUnique({
            where: { id }
        })
    }
}