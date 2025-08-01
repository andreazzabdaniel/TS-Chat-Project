import { UniqueEntitieID } from "@/core/entities/unique-entitie-id"
import { QuestionRespository } from "../repositories/question-repository"
import { QuestionComents } from "../../enterprise/entities/question-coment"
import { QuestionComentsRepository } from "../repositories/question-coments-repository"
import { Either, left, right } from "@/core/either"
import { ResourceNotFoundError } from "./error/resurce-not-found-error"

interface ComentOnQuestionUseCaseRequest{
  authorId: string
  questionId: string
  content: string
}

type ComentOnQuestionUseCaseResponse = Either<
  ResourceNotFoundError, 
  {questionComent: QuestionComents}
>

export class ComentOnQuestionUseCase{
  constructor(
    private questionsRepository: QuestionRespository,
    private questionComentRepository: QuestionComentsRepository
  ){}

  async execute( { authorId, questionId, content } : ComentOnQuestionUseCaseRequest) : Promise<ComentOnQuestionUseCaseResponse>{
    const question = await this.questionsRepository.findById(questionId)

    if(!question){
      return left(new ResourceNotFoundError())
    }

    const questionComent = QuestionComents.create({
      authorId: new UniqueEntitieID(),
      questionId: new UniqueEntitieID(questionId),
      content,
    })
  
    await this.questionComentRepository.create(questionComent)

    return right({
      questionComent
    })
  }
}