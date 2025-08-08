import { UniqueEntitieID } from "@/core/entities/unique-entitie-id";
import { AnswerAttachment, AnswerAttachmentProps } from "@/domain/forum/enterprise/entities/answer-attachment";

export function makeAnswerAttachment(
  override: Partial<AnswerAttachmentProps> = {},
  id?: UniqueEntitieID
) {
  const newAnswerComent = AnswerAttachment.create(
    {
      answerId: new UniqueEntitieID(),
      attachmentId: new UniqueEntitieID(),
      ...override
    }, 
    id
  )

  return newAnswerComent
}