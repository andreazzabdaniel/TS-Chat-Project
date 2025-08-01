import { Either, left, right } from "@/core/either"
import { Question } from "../../enterprise/entities/question"
import { QuestionRespository } from "../repositories/question-repository"
import { ResourceNotFoundError } from "./error/resurce-not-found-error"

interface GetQuestionBySlugUseCaseRequest{
  slug: string
}

type GetQuestionBySlugUseCaseResponse = Either<
  ResourceNotFoundError,
  {question: Question}
>

export class GetQuestionBySlugUseCase{
  constructor(
    private questionsRepository: QuestionRespository
  ){}

  async execute( { slug } : GetQuestionBySlugUseCaseRequest) : Promise<GetQuestionBySlugUseCaseResponse>{
    const question = await this.questionsRepository.findBySlug(slug)

    if(!question){
      return left(new ResourceNotFoundError())
    }

    return right({
      question
    })
  }
}