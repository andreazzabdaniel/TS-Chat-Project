import { Either, left, right } from "@/core/either"
import { AnswerRespository } from "../repositories/answer-repository"
import { ResourceNotFoundError } from "./error/resurce-not-found-error"
import { NotAllowedError } from "./error/not-alowed-error"

interface DeleteAnswerUseCaseRequest{
  authorId: string
  questionId: string
}

type DeleteAnswerUseCaseResponse = Either<
  ResourceNotFoundError | NotAllowedError, 
  {}
>

export class DeleteAnswerUseCase{
  constructor(
    private answerRepository: AnswerRespository
  ){}

  async execute( { questionId, authorId } : DeleteAnswerUseCaseRequest) : Promise<DeleteAnswerUseCaseResponse>{
    const question = await this.answerRepository.findById(questionId)

    if(!question){
      return left(new ResourceNotFoundError())
    }

    if(authorId != question.authorId.toString()){
      return left(new NotAllowedError())
    }

    await this.answerRepository.delete(question)

    return right({})
  }
}