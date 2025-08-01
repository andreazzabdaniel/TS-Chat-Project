import { UniqueEntitieID } from "@/core/entities/unique-entitie-id"
import { AnswerComents } from "../../enterprise/entities/answer-coment"
import { AnswerRespository } from "../repositories/answer-repository"
import { AnswerComentsRepository } from "../repositories/answer-coments-repository"
import { Either, left, right } from "@/core/either"
import { ResourceNotFoundError } from "./error/resurce-not-found-error"

interface ComentOnAnswerUseCaseRequest{
  authorId: string
  answerId: string
  content: string
}

type ComentOnAnswerUseCaseResponse = Either<
  ResourceNotFoundError, 
  {answerComent: AnswerComents}
>

export class ComentOnAnswerUseCase{
  constructor(
    private answersRepository: AnswerRespository,
    private answerComentRepository: AnswerComentsRepository
  ){}

  async execute( { authorId, answerId, content } : ComentOnAnswerUseCaseRequest) : Promise<ComentOnAnswerUseCaseResponse>{
    const answer = await this.answersRepository.findById(answerId)

    if(!answer){
      return left(new ResourceNotFoundError())
    }

    const answerComent = AnswerComents.create({
      authorId: new UniqueEntitieID(),
      answerId: new UniqueEntitieID(answerId),
      content,
    })
  
    await this.answerComentRepository.create(answerComent)

    return right({
      answerComent
    })
  }
}