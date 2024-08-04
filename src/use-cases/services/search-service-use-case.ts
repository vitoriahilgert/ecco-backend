import { Service } from "@prisma/client";
import { SearchServiceDTO } from "../../dtos/service/service-dto";
import { CategoryRepository } from "../../repository/categories-repository";
import { ServiceRepository } from "../../repository/services-repository";
import { SubCategoryRepository } from "../../repository/subcategories-repository";
import { CategoryNotFound } from "../errors/category-error";
import { SubCategoryDoesNotMatch, SubCategoryNotFound } from "../errors/subCategory-error";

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