import { UniqueEntitieID } from "@/core/entities/unique-entitie-id"
import { Optional } from "@/core/types/optional"
import { Coments, ComentsProps } from "./coment"

export interface AnswerComentsProps extends ComentsProps{
  answerId: UniqueEntitieID
}

export class AnswerComents extends Coments<AnswerComentsProps>{
  get answerId() {
    return this.props.answerId
  }

  static create(
    props: Optional<AnswerComentsProps, 'createdAt'>,
    id?: UniqueEntitieID
  ) {
    const questionComents = new AnswerComents({
      ...props,
      createdAt: props.createdAt ?? new Date(),
    }, id)

    return questionComents
  }
}