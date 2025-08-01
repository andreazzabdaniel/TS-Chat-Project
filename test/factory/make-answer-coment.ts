import { UniqueEntitieID } from "@/core/entities/unique-entitie-id";
import { AnswerComents, AnswerComentsProps } from "@/domain/forum/enterprise/entities/answer-coment";
import { faker } from '@faker-js/faker'

export function makeAnswerComent(
  override: Partial<AnswerComentsProps> = {},
  id?: UniqueEntitieID
) {
  const newAnswer = AnswerComents.create(
    {
      authorId: new UniqueEntitieID(),
      answerId: new UniqueEntitieID(),
      content: faker.lorem.text(),
      ...override
    }, 
    id
  )

  return newAnswer
}