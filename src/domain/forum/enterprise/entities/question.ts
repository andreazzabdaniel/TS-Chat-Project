import { AggregateRoot } from "@/core/entities/agregate-root"
import { Slug } from "./value-objects/slug"
import { UniqueEntitieID } from "@/core/entities/unique-entitie-id"
import { Optional } from "@/core/types/optional"
import dayjs from "dayjs"
import { QuestionAttachmentList } from "./question-attachment-list"

export interface QuestionProps{
  title: string 
  slug: Slug
  content: string 
  authorId: UniqueEntitieID
  bestAnswerId?: UniqueEntitieID
  attachments: QuestionAttachmentList
  createdAt: Date
  updatedAt?: Date
}

export class Question extends AggregateRoot<QuestionProps>{
  get title(){
    return this.props.title
  } 
  
  get slug(){
    return this.props.slug
  } 

  get content(){
    return this.props.content
  }

  get authorId(){
    return this.props.authorId
  }

  get bestAnswerId(){
    return this.props.bestAnswerId
  }

  get attachments(){
    return this.props.attachments
  }

  get createdAt(){
    return this.props.createdAt
  }

  get updatedAt(){
    return this.props.updatedAt
  }

  get isNew(): boolean{
    return dayjs().diff(this.createdAt, 'days') <= 3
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
  
  set title(title: string){
    this.props.title = title
    this.props.slug = Slug.createFromText(title)
    this.touch()
  }
  
  set content(content: string){
    this.props.content = content
    this.touch()
  }
  
  set bestAnswerId(bestAnswerId: UniqueEntitieID | undefined){
    this.props.bestAnswerId = bestAnswerId 
    this.touch()
  }

  set attachments(attachments: QuestionAttachmentList){
    this.props.attachments = attachments
    this.touch()
  }

  static create(
    props: Optional<QuestionProps, 'createdAt' | 'slug' | 'attachments'>,
    id?: UniqueEntitieID
  ) {
    const question = new Question({
      ...props,
      slug: props.slug ?? Slug.createFromText(props.title),
      attachments: props.attachments ?? new QuestionAttachmentList(),
      createdAt: props.createdAt ?? new Date(),
    }, id)

    return question
  }
}