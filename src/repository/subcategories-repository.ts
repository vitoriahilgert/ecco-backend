import { SubCategory } from "@prisma/client";

export interface SubCategoryRepository {
    findById(id: string): Promise<SubCategory | null>
}