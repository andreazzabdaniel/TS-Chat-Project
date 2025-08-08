import { Either, left, right } from "@/core/either"
import { Answer } from "../../enterprise/entities/answer"
import { AnswerRespository } from "../repositories/answer-repository"
import { ResourceNotFoundError } from "./error/resurce-not-found-error"
import { NotAllowedError } from "./error/not-alowed-error"
import { AnswerAttachmentRepository } from "../repositories/answer-attachments-repository"
import { AnswerAttachmentList } from "../../enterprise/entities/answer-attachment-list"
import { AnswerAttachment } from "../../enterprise/entities/answer-attachment"
import { UniqueEntitieID } from "@/core/entities/unique-entitie-id"

interface EditAnswerUseCaseRequest{
  authorId: string
  content: string
  answerId: string
  attachmentsIds: string[]
}

type EditAnswerUseCaseResponse = Either<
  ResourceNotFoundError | NotAllowedError,
  {answer: Answer}
>

export class EditAnswerUseCase{
  constructor(
    private answerAttachmentRepository: AnswerAttachmentRepository,
    private answersRepository: AnswerRespository
  ){}

  async execute( { authorId, content, answerId, attachmentsIds } : EditAnswerUseCaseRequest) : Promise<EditAnswerUseCaseResponse>{
    const answer = await this.answersRepository.findById(answerId)

    if(!answer){
      return left(new ResourceNotFoundError())
    }

    if(authorId != answer.authorId.toString()){
      return left(new NotAllowedError())
    }

    const currentAnswerAttachments = await this.answerAttachmentRepository.findManyByAnswerId(answerId)
    const answerAttachmentList = new AnswerAttachmentList(currentAnswerAttachments)

    const answerAttachments = attachmentsIds.map(attachmentId => {
      return AnswerAttachment.create({
        attachmentId: new UniqueEntitieID(attachmentId),
        answerId: answer.id
      })
    })

    answerAttachmentList.update(answerAttachments)
    answer.content = content
    answer.attachment = answerAttachmentList

    await this.answersRepository.save(answer)

    return right({
      answer
    })
  }
}