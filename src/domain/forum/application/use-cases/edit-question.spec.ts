import { InMemoryQuestionRepository } from 'test/repositories/in-memory-question-repository'
import { makeQuestion } from 'test/factory/make-question'
import { UniqueEntitieID } from '@/core/entities/unique-entitie-id'
import { EditQuestionUseCase } from './edit-question'
import { NotAllowedError } from './error/not-alowed-error'

let inMemoryQuestionRepository: InMemoryQuestionRepository 
let sut: EditQuestionUseCase
 
describe('Edit Question Use Case', () => {
  beforeEach(() => {
    inMemoryQuestionRepository = new InMemoryQuestionRepository()
    sut = new EditQuestionUseCase(inMemoryQuestionRepository)
  })

  it('shuld be able to edit a question', async () => {
    const newQuestion = makeQuestion({
      authorId: new UniqueEntitieID('author01')
    }, new UniqueEntitieID('question01'))

    await inMemoryQuestionRepository.create(newQuestion)

    await sut.execute({
       questionId: newQuestion.id.toString(),
       authorId: 'author01',
       title: 'test title',
       content: 'test content',
    })

    await expect(inMemoryQuestionRepository.items[0]).toMatchObject({
      title: 'test title',
      content: 'test content',
    })
  })
  
  it('shuld not be able to edit a question from another user', async () => {
    const newQuestion = makeQuestion({
      authorId: new UniqueEntitieID('author01')
    }, new UniqueEntitieID('question01'))

    await inMemoryQuestionRepository.create(newQuestion)

      const result = await sut.execute({
        authorId: 'author02',
        title: 'test title',
        content: 'test content',
        questionId: newQuestion.id.toString()
      })
    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(NotAllowedError)
  })
})