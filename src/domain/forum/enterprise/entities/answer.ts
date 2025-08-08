import { Entitie } from "@/core/entities/entities"
import { UniqueEntitieID } from "@/core/entities/unique-entitie-id"
import { Optional } from "@/core/types/optional"
import { AnswerAttachmentList } from "./answer-attachment-list"

export interface AnswerProps{
  content: string
  authorId: UniqueEntitieID
  questionId: UniqueEntitieID
  attachments: AnswerAttachmentList
  createdAt: Date
  updatedAt?: Date
}

export class Answer extends Entitie<AnswerProps>{
  get content(){
    return this.props.content
  } 
  
  get authorId(){
    return this.props.authorId
  } 

  get questionId(){
    return this.props.questionId
  }

  get attachment(){
    return this.props.attachments
  }

  get createdAt(){
    return this.props.createdAt
  }

  get updatedAt(){
    return this.props.updatedAt
  }

  get excert() {
    return this.content
      .substring(0, 120)
      .trimEnd()
      .concat('...')
  }

  private touch(){
    this.props.updatedAt = new Date()
  }

  set content(content: string){
    this.props.content = content
    this.touch()
  }
  
  set attachment(attachment: AnswerAttachmentList){
    this.props.attachments = attachment
    this.touch()
  }

  static create(
    props: Optional<AnswerProps, 'createdAt' | 'attachments'>,
    id?: UniqueEntitieID
  ) {
    const answer = new Answer({
      ...props,
      attachments: props.attachments ?? new AnswerAttachmentList(),
      createdAt: props.createdAt ?? new Date(),
    }, id)

    return answer
  }
}