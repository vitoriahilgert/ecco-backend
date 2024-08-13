import { Service } from "@prisma/client";
import { SearchServiceDTO } from "../../dtos/service/serviceDTO";
import { CategoryRepository } from "../../repository/categoriesRepository";
import { ServiceRepository } from "../../repository/servicesRepository";
import { SubCategoryRepository } from "../../repository/subCategoriesRepository";
import { CategoryNotFound } from "../errors/categoryError";
import { SubCategoryDoesNotMatch, SubCategoryNotFound } from "../errors/subCategoryError";

export class SearchServiceUseCase {
    constructor(private servicesRepository: ServiceRepository,
        private categoriesRepository: CategoryRepository,
        private subCategoriesRepository: SubCategoryRepository
    ) { }

    async execute(data: SearchServiceDTO): Promise<Service[]> {
        const { categoryId, subCategoryId } = data

        const category = await this.categoriesRepository.findById(categoryId)

        if (!category) {
            throw new CategoryNotFound()
        }

        if (subCategoryId) {
            const subCategory = await this.subCategoriesRepository.findById(subCategoryId)

            if (!subCategory) {
                throw new SubCategoryNotFound()
            }

            const subCategoriesByCategory = await this.subCategoriesRepository.findAllByCategory(categoryId)
            if (!subCategoriesByCategory.some(sc => sc.id === subCategoryId)) {
                throw new SubCategoryDoesNotMatch()
            }
        }

        return await this.servicesRepository.search(data)
    }

}