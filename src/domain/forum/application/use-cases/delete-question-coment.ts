import { Either, left, right } from "@/core/either"
import { QuestionComentsRepository } from "../repositories/question-coments-repository"
import { ResourceNotFoundError } from "./error/resurce-not-found-error"
import { NotAllowedError } from "./error/not-alowed-error"

interface DeleteQuestionComentUseCaseRequest{
  authorId: string
  questionComentId: string
}

type DeleteQuestionComentUseCaseResponse = Either<
  ResourceNotFoundError | NotAllowedError, 
  {}
>

export class DeleteQuestionComentUseCase{
  constructor(
    private questionComentRepository: QuestionComentsRepository
  ){}

  async execute( { authorId, questionComentId } : DeleteQuestionComentUseCaseRequest) : Promise<DeleteQuestionComentUseCaseResponse>{
    const questionComent = await this.questionComentRepository.findById(questionComentId)

    if(!questionComent){
      return left(new ResourceNotFoundError())
    }

    if(questionComent.authorId.toString() != authorId) {
      return left(new NotAllowedError())
    }
    await this.questionComentRepository.delete(questionComent)

    return right({})
  }
}