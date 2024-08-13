import { Category } from "@prisma/client";

export interface CategoryRepository {
    findById(id: string): Promise<Category | null>
}