import { UniqueEntitieID } from "@/core/entities/unique-entitie-id"
import { Question } from "../../enterprise/entities/question"
import { QuestionRespository } from "../repositories/question-repository"
import { Either, right } from "@/core/either"

interface CreateQuestionUseCaseRequest{
  authorId: string
  title: string
  content: string 
}

type CreateQuestionUseCaseResponse = Either<
  null, 
  {question: Question}
> 

export class CreateQuestionUseCase{
  constructor(
    private questionsRepository: QuestionRespository
  ){}

  async execute( { authorId, title, content } : CreateQuestionUseCaseRequest) : Promise<CreateQuestionUseCaseResponse>{
    const question = Question.create({
      authorId: new UniqueEntitieID(authorId),
      title,
      content
    })

    await this.questionsRepository.create(question)

    return right({
      question
    })
  }
}