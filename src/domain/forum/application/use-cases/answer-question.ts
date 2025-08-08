import { UniqueEntitieID } from "@/core/entities/unique-entitie-id"
import { Answer } from "../../enterprise/entities/answer"
import { AnswerRespository } from "../repositories/answer-repository"
import { Either, right } from "@/core/either"
import { AnswerAttachment } from "../../enterprise/entities/answer-attachment"
import { AnswerAttachmentList } from "../../enterprise/entities/answer-attachment-list"

interface AnswerQuestionUseCaseRequest{
  instructorId: string
  questionId: string
  attachmentsIds: string[]
  content: string
}

type AnswerQuestionUseCaseResponse = Either<
  null, 
  {answer: Answer}
>

export class AnswerQuestionUseCase{
  constructor(
    private answerRepository: AnswerRespository
  ){}

  async execute( { instructorId, questionId, content, attachmentsIds } : AnswerQuestionUseCaseRequest): Promise<AnswerQuestionUseCaseResponse>{
    const answer = Answer.create({
      content, 
      authorId: new UniqueEntitieID(instructorId),
      questionId: new UniqueEntitieID(questionId),
    })
  
    const answerAttachments = attachmentsIds.map(attachmentId => {
      return AnswerAttachment.create({
        attachmentId: new UniqueEntitieID(attachmentId),
        answerId: answer.id
      })
    })

    answer.attachment = new AnswerAttachmentList(answerAttachments)

    await this.answerRepository.create(answer)

    return right({answer})
  }
}