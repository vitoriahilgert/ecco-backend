import { UsersRepositories } from '../../repository/users-repository'
import {
  DocumentAlreadyVerified,
  MissingData,
  UserNotFound,
} from '../errors/user-errors'
import { ValidateDocumentDTO } from '../../dtos/user/validate-document-dto'

export class ValidateDocumentUseCase {
  constructor(private usersRepositories: UsersRepositories) { }

  async update(email: string, data: ValidateDocumentDTO): Promise<void> {
    const user = await this.usersRepositories.findbyEmail(email)

    if (!user) {
      throw new UserNotFound()
    }

    if (user.verified) {
      throw new DocumentAlreadyVerified()
    }

    if (
      data.documentBack === undefined ||
      data.documentFront === undefined ||
      data.documentType === undefined
    ) {
      throw new MissingData()
    }

    const validate = await this.usersRepositories.validateDocument(
      data.documentBack,
      data.documentFront,
      data.documentType,
    )
    if (!validate) {
      throw new Error('Document not validated')
    } else {
      await this.usersRepositories.update(email, { verified: true, documentBack: data.documentBack, documentFront: data.documentFront, documentType: data.documentType })
    }
  }
}
