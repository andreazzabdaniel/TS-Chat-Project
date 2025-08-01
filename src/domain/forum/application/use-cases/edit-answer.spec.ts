import { makeAnswer } from 'test/factory/make-answer'
import { UniqueEntitieID } from '@/core/entities/unique-entitie-id'
import { EditAnswerUseCase } from './edit-answer'
import { InMemoryAnswerRepository } from 'test/repositories/in-memory-answers-repository'
import { NotAllowedError } from './error/not-alowed-error'

let inMemoryAnswerRepository: InMemoryAnswerRepository 
let sut: EditAnswerUseCase
 
describe('Edit Answer Use Case', () => {
  beforeEach(() => {
    inMemoryAnswerRepository = new InMemoryAnswerRepository()
    sut = new EditAnswerUseCase(inMemoryAnswerRepository)
  })

  it('shuld be able to edit a answer', async () => {
    const newAnswer = makeAnswer({
      authorId: new UniqueEntitieID('author01')
    }, new UniqueEntitieID('answer01'))

    await inMemoryAnswerRepository.create(newAnswer)

    await sut.execute({
       answerId: newAnswer.id.toString(),
       authorId: 'author01',
       content: 'test content',
    })

    await expect(inMemoryAnswerRepository.items[0]).toMatchObject({
      content: 'test content',
    })
  })
  
  it('shuld not be able to edit a answer from another user', async () => {
    const newAnswer = makeAnswer({
      authorId: new UniqueEntitieID('author01')
    }, new UniqueEntitieID('answer01'))

    await inMemoryAnswerRepository.create(newAnswer)

      const result = await sut.execute({
        authorId: 'author02',
        content: 'test content',
        answerId: newAnswer.id.toString()
      })
    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(NotAllowedError)
  })
})