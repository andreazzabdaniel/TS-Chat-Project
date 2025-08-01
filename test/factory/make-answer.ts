import { UniqueEntitieID } from "@/core/entities/unique-entitie-id";
import { Answer, AnswerProps } from "@/domain/forum/enterprise/entities/answer";
import { faker } from '@faker-js/faker'

export function makeAnswer(
  override: Partial<AnswerProps> = {},
  id?: UniqueEntitieID
) {
  const newAnswer = Answer.create(
    {
      authorId: new UniqueEntitieID(),
      questionId: new UniqueEntitieID(),
      content: faker.lorem.text(),
      ...override
    }, 
    id
  )

  return newAnswer
}