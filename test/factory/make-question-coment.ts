import { UniqueEntitieID } from "@/core/entities/unique-entitie-id";
import { QuestionComents, QuestionComentsProps } from "@/domain/forum/enterprise/entities/question-coment";
import { faker } from '@faker-js/faker'

export function makeQuestionComent(
  override: Partial<QuestionComentsProps> = {},
  id?: UniqueEntitieID
) {
  const newQuestionComent = QuestionComents.create(
    {
      authorId: new UniqueEntitieID(),
      questionId: new UniqueEntitieID(),
      content: faker.lorem.text(),
      ...override
    }, 
    id
  )

  return newQuestionComent
}