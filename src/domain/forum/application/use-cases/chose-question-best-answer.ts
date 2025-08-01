import { AnswerRespository } from "../repositories/answer-repository"
import { Question } from "../../enterprise/entities/question"
import { QuestionRespository } from "../repositories/question-repository"
import { Either, left, right } from "@/core/either"
import { ResourceNotFoundError } from "./error/resurce-not-found-error"
import { NotAllowedError } from "./error/not-alowed-error"

interface ChoseQuestionBestAnswerUseCaseRequest{
  authorId: string
  answerId: string
}

type ChoseQuestionBestAnswerUseCaseResponse = Either<
  ResourceNotFoundError | NotAllowedError, 
  {question: Question}
>

export class ChoseQuestionBestAnswerUseCase{
  constructor(
    private questionRepository: QuestionRespository,
    private answerRepository: AnswerRespository
  ){}

  async execute( { answerId, authorId } : ChoseQuestionBestAnswerUseCaseRequest): Promise<ChoseQuestionBestAnswerUseCaseResponse>{
    const answer = await this.answerRepository.findById(answerId)

    if(!answer){
      return left(new ResourceNotFoundError())
    }

    const question = await this.questionRepository.findById(answer.questionId.toString())

    if(!question){
      return left(new ResourceNotFoundError())
    }

    if(authorId != question.authorId.toString()){
      return left(new NotAllowedError())
    }

    question.bestAnswerId = answer.id

    await this.questionRepository.save(question)

    return right({
      question
    })
  }
}