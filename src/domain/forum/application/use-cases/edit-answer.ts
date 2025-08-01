import { Either, left, right } from "@/core/either"
import { Answer } from "../../enterprise/entities/answer"
import { AnswerRespository } from "../repositories/answer-repository"
import { ResourceNotFoundError } from "./error/resurce-not-found-error"
import { NotAllowedError } from "./error/not-alowed-error"

interface EditAnswerUseCaseRequest{
  authorId: string
  content: string
  answerId: string
}

type EditAnswerUseCaseResponse = Either<
  ResourceNotFoundError | NotAllowedError,
  {answer: Answer}
>

export class EditAnswerUseCase{
  constructor(
    private answersRepository: AnswerRespository
  ){}

  async execute( { authorId, content, answerId } : EditAnswerUseCaseRequest) : Promise<EditAnswerUseCaseResponse>{
    const answer = await this.answersRepository.findById(answerId)

    if(!answer){
      return left(new ResourceNotFoundError())
    }

    if(authorId != answer.authorId.toString()){
      return left(new NotAllowedError())
    }

    answer.content = content

    await this.answersRepository.save(answer)

    return right({
      answer
    })
  }
}