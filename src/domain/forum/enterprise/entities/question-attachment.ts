import { Entitie } from "@/core/entities/entities";
import { UniqueEntitieID } from "@/core/entities/unique-entitie-id";

export interface QuestionAttachmentProps{
  questionId: UniqueEntitieID
  attachmentId: UniqueEntitieID
}

export class QuestionAttachment extends Entitie<QuestionAttachmentProps>{
  get questionId(){
    return this.props.questionId
  }

  get attachmentId(){
    return this.props.attachmentId
  }


  static create(props: QuestionAttachmentProps, id?: UniqueEntitieID){
    const attachment = new QuestionAttachment(props, id)

    return attachment
  }
}