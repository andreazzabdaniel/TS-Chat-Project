import { UniqueEntitieID } from "@/core/entities/unique-entitie-id";
import { Question, QuestionProps } from "@/domain/forum/enterprise/entities/question";
import { faker } from '@faker-js/faker'

export function makeQuestion(
  override: Partial<QuestionProps> = {},
  id?: UniqueEntitieID
) {
  const newQuestion = Question.create(
    {
      authorId: new UniqueEntitieID(),
      title: faker.lorem.sentence(),
      content: faker.lorem.text(),
      ...override
    }, 
    id
  )

  return newQuestion
}