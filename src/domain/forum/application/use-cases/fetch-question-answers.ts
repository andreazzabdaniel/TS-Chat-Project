import { Either, right } from "@/core/either"
import { Answer } from "../../enterprise/entities/answer"
import { AnswerRespository } from "../repositories/answer-repository"

interface FetchQuestionAnswersUseCaseRequest{
  page: number
  questionId: string
}

type FetchQuestionAnswersUseCaseResponse = Either<
  null,
  {answers: Answer[]}
>

export class FetchQuestionAnswersUseCase{
  constructor(
    private answerRepository: AnswerRespository
  ){}

  async execute( { page, questionId } : FetchQuestionAnswersUseCaseRequest) : Promise<FetchQuestionAnswersUseCaseResponse>{
    const answers = await this.answerRepository.findManByQuestionId( questionId, { page })

    return right({
      answers
    })
  }
}