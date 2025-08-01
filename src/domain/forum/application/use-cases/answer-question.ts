import { UniqueEntitieID } from "@/core/entities/unique-entitie-id"
import { Answer } from "../../enterprise/entities/answer"
import { AnswerRespository } from "../repositories/answer-repository"
import { Either, right } from "@/core/either"

interface AnswerQuestionUseCaseRequest{
  instructorId: string
  questionId: string
  content: string
}

type AnswerQuestionUseCaseResponse = Either<
  null, 
  {answer: Answer}
>

export class AnswerQuestionUseCase{
  constructor(
    private answerRepository: AnswerRespository
  ){}

  async execute( { instructorId, questionId, content } : AnswerQuestionUseCaseRequest): Promise<AnswerQuestionUseCaseResponse>{
    const answer = Answer.create({
      content, 
      authorId: new UniqueEntitieID(instructorId),
      questionId: new UniqueEntitieID(questionId),
    })
  
    await this.answerRepository.create(answer)

    return right({answer})
  }
}