import { Either, right } from "@/core/either"
import { AnswerComents } from "../../enterprise/entities/answer-coment"
import { AnswerComentsRepository } from "../repositories/answer-coments-repository"

interface FetchAnswerComentsUseCaseRequest{
  page: number
  answerId: string
}

type FetchAnswerComentsUseCaseResponse = Either<
  null,
  {answerComents: AnswerComents[]}
>

export class FetchAnswerComentsUseCase{
  constructor(
    private answerComentsRepository: AnswerComentsRepository
  ){}

  async execute( { page, answerId } : FetchAnswerComentsUseCaseRequest) : Promise<FetchAnswerComentsUseCaseResponse>{
    const answerComents = await this.answerComentsRepository.findManyByAnswerId( answerId, { page })

    return right({
      answerComents
    })
  }
}