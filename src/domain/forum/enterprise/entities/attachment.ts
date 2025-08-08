import { Entitie } from "@/core/entities/entities";
import { UniqueEntitieID } from "@/core/entities/unique-entitie-id";

interface AttachmentProps{
  title: string
  link: string
}

export class Attachment extends Entitie<AttachmentProps>{
  get title(){
    return this.props.title
  }

  get link(){
    return this.props.link
  }

  static create(props: AttachmentProps, id?: UniqueEntitieID){
    const attachment = new Attachment(props, id)

    return attachment
  }
}