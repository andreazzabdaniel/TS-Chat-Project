import { UniqueEntitieID } from "@/core/entities/unique-entitie-id";
import { QuestionAttachment, QuestionAttachmentProps } from "@/domain/forum/enterprise/entities/question-attachment";

export function makeQuestionAttachment(
  override: Partial<QuestionAttachmentProps> = {},
  id?: UniqueEntitieID
) {
  const newQuestionComent = QuestionAttachment.create(
    {
      questionId: new UniqueEntitieID(),
      attachmentId: new UniqueEntitieID(),
      ...override
    }, 
    id
  )

  return newQuestionComent
}