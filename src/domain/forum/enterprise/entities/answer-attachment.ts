import { Entitie } from "@/core/entities/entities";
import { UniqueEntitieID } from "@/core/entities/unique-entitie-id";

export interface AnswerAttachmentProps{
  answerId: UniqueEntitieID
  attachmentId: UniqueEntitieID
}

export class AnswerAttachment extends Entitie<AnswerAttachmentProps>{
  get answerId(){
    return this.props.answerId
  }

  get attachmentId(){
    return this.props.attachmentId
  }


  static create(props: AnswerAttachmentProps, id?: UniqueEntitieID){
    const attachment = new AnswerAttachment(props, id)

    return attachment
  }
}