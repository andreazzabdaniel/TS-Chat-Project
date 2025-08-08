import { Either, left, right } from "@/core/either"
import { Question } from "../../enterprise/entities/question"
import { QuestionRespository } from "../repositories/question-repository"
import { ResourceNotFoundError } from "./error/resurce-not-found-error"
import { NotAllowedError } from "./error/not-alowed-error"
import { QuestionAttachmentRepository } from "../repositories/question-attachments-repository"
import { QuestionAttachmentList } from "../../enterprise/entities/question-attachment-list"
import { QuestionAttachment } from "../../enterprise/entities/question-attachment"
import { UniqueEntitieID } from "@/core/entities/unique-entitie-id"

interface EditQuestionUseCaseRequest{
  authorId: string
  title: string
  content: string
  questionId: string
  attachmentsIds: string[]
}

type EditQuestionUseCaseResponse = Either<
  ResourceNotFoundError | NotAllowedError,
  {question: Question}  
>
export class EditQuestionUseCase{
  constructor(
    private questionsRepository: QuestionRespository,
    private questionAttachmentsRepository: QuestionAttachmentRepository,
  ){}

  async execute( { authorId, title, content, questionId, attachmentsIds } : EditQuestionUseCaseRequest) : Promise<EditQuestionUseCaseResponse>{
    const question = await this.questionsRepository.findById(questionId)

    if(!question){
      return left(new ResourceNotFoundError())
    }

    if(authorId != question.authorId.toString()){
      return left(new NotAllowedError())
    }

    const currentQuestionAttachments = await this.questionAttachmentsRepository.findManyByQuestionId(questionId)
    const questionAttachmentList = new QuestionAttachmentList(currentQuestionAttachments)

    const questionAttachments = attachmentsIds.map(attachmentId => {
      return QuestionAttachment.create({
        attachmentId: new UniqueEntitieID(attachmentId),
        questionId: question.id
      })
    })

    questionAttachmentList.update(questionAttachments)

    question.title = title
    question.content = content
    question.attachments = questionAttachmentList

    await this.questionsRepository.save(question)

    return right({
      question
    })
  }
}