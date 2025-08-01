import { Either, left, right } from "@/core/either"
import { QuestionRespository } from "../repositories/question-repository"
import { ResourceNotFoundError } from "./error/resurce-not-found-error"
import { NotAllowedError } from "./error/not-alowed-error"

interface DeleteQuestionUseCaseRequest{
  authorId: string
  questionId: string
}

type DeleteQuestionUseCaseResponse = Either<
  ResourceNotFoundError | NotAllowedError,
  {}
>

export class DeleteQuestionUseCase{
  constructor(
    private questionsRepository: QuestionRespository
  ){}

  async execute( { questionId, authorId } : DeleteQuestionUseCaseRequest) : Promise<DeleteQuestionUseCaseResponse>{
    const question = await this.questionsRepository.findById(questionId)

    if(!question){
      return left(new ResourceNotFoundError())
    }

    if(authorId != question.authorId.toString()){
      return left(new NotAllowedError())
    }

    await this.questionsRepository.delete(question)

    return right({})
  }
}