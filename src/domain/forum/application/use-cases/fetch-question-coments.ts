import { Either, right } from "@/core/either"
import { QuestionComents } from "../../enterprise/entities/question-coment"
import { QuestionComentsRepository } from "../repositories/question-coments-repository"

interface FetchQuestionComentsUseCaseRequest{
  page: number
  questionId: string
}

type FetchQuestionComentsUseCaseResponse = Either<
  null,
  {questionComents: QuestionComents[]}
>

export class FetchQuestionComentsUseCase{
  constructor(
    private questionComentsRepository: QuestionComentsRepository
  ){}

  async execute( { page, questionId } : FetchQuestionComentsUseCaseRequest) : Promise<FetchQuestionComentsUseCaseResponse>{
    const questionComents = await this.questionComentsRepository.findManyByQuestionId( questionId, { page })

    return right({
      questionComents
    })
  }
}