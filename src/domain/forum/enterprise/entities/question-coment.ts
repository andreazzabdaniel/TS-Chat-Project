import { UniqueEntitieID } from "@/core/entities/unique-entitie-id"
import { Optional } from "@/core/types/optional"
import { Coments, ComentsProps } from "./coment"

export interface QuestionComentsProps extends ComentsProps{
  questionId: UniqueEntitieID
}

export class QuestionComents extends Coments<QuestionComentsProps>{
  get questionId() {
    return this.props.questionId
  }

  static create(
    props: Optional<QuestionComentsProps, 'createdAt'>,
    id?: UniqueEntitieID
  ) {
    const questionComents = new QuestionComents({
      ...props,
      createdAt: props.createdAt ?? new Date(),
    }, id)

    return questionComents
  }
}