import { Either, left, right } from "@/core/either"
import { Question } from "../../enterprise/entities/question"
import { QuestionRespository } from "../repositories/question-repository"
import { ResourceNotFoundError } from "./error/resurce-not-found-error"
import { NotAllowedError } from "./error/not-alowed-error"

interface EditQuestionUseCaseRequest{
  authorId: string
  title: string
  content: string
  questionId: string
}

type EditQuestionUseCaseResponse = Either<
  ResourceNotFoundError | NotAllowedError,
  {question: Question}  
>
export class EditQuestionUseCase{
  constructor(
    private questionsRepository: QuestionRespository
  ){}

  async execute( { authorId, title, content, questionId } : EditQuestionUseCaseRequest) : Promise<EditQuestionUseCaseResponse>{
    const question = await this.questionsRepository.findById(questionId)

    if(!question){
      return left(new ResourceNotFoundError())
    }

    if(authorId != question.authorId.toString()){
      return left(new NotAllowedError())
    }

    question.title = title
    question.content = content

    await this.questionsRepository.save(question)

    return right({
      question
    })
  }
}