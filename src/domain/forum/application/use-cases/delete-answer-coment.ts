import { Either, left, right } from "@/core/either"
import { AnswerComentsRepository } from "../repositories/answer-coments-repository"
import { ResourceNotFoundError } from "./error/resurce-not-found-error"
import { NotAllowedError } from "./error/not-alowed-error"

interface DeleteAnswerComentUseCaseRequest{
  authorId: string
  answerComentId: string
}

type DeleteAnswerComentUseCaseResponse = Either<
  ResourceNotFoundError | NotAllowedError, 
  {}
>

export class DeleteAnswerComentUseCase{
  constructor(
    private answerComentRepository: AnswerComentsRepository
  ){}

  async execute( { authorId, answerComentId } : DeleteAnswerComentUseCaseRequest) : Promise<DeleteAnswerComentUseCaseResponse>{
    const answerComent = await this.answerComentRepository.findById(answerComentId)

    if(!answerComent){
      return left(new ResourceNotFoundError())
    }

    if(answerComent.authorId.toString() != authorId) {
      return left(new NotAllowedError())
    }
    await this.answerComentRepository.delete(answerComent)

    return right({})
  }
}