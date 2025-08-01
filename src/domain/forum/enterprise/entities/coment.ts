import { Entitie } from "@/core/entities/entities"
import { UniqueEntitieID } from "@/core/entities/unique-entitie-id"

export interface ComentsProps{
  authorId: UniqueEntitieID
  content: string
  createdAt: Date
  updatedAt?: Date
}

export abstract class Coments<Props extends ComentsProps> extends Entitie<Props>{
  get authorId(){
    return this.props.authorId
  } 
  
  get content(){
    return this.props.content
  } 

  get createdAt(){
    return this.props.createdAt
  }

  get updatedAt(){
    return this.props.updatedAt
  }

  private touch(){
    this.props.updatedAt = new Date()
  }

  set content(content: string){
    this.props.content = content
    this.touch()
  }
}