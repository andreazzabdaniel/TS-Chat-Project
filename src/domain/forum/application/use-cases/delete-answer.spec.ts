import { UniqueEntitieID } from '@/core/entities/unique-entitie-id'
import { DeleteAnswerUseCase } from './delete-answer'
import { InMemoryAnswerRepository } from 'test/repositories/in-memory-answers-repository'
import { makeAnswer } from 'test/factory/make-answer'
import { NotAllowedError } from './error/not-alowed-error'
import { InMemoryAnswerAttachmentRepository } from 'test/repositories/in-memory-answer-attachments-repository'
import { makeAnswerAttachment } from 'test/factory/make-answer-attachment'

let inMemoryAnswerAttachmntsRepository: InMemoryAnswerAttachmentRepository
let inMemoryAnswerRepository: InMemoryAnswerRepository 
let sut: DeleteAnswerUseCase

describe('Delete Question Use Case', () => {
  beforeEach(() => {
    inMemoryAnswerAttachmntsRepository = new InMemoryAnswerAttachmentRepository()
    inMemoryAnswerRepository = new InMemoryAnswerRepository(inMemoryAnswerAttachmntsRepository)
    sut = new DeleteAnswerUseCase(inMemoryAnswerRepository)
  })

  it('shuld be able to delete a question', async () => {
    const newAnswer = makeAnswer({
      authorId: new UniqueEntitieID('author01')
    }, new UniqueEntitieID('question01'))

    await inMemoryAnswerRepository.create(newAnswer)

    inMemoryAnswerAttachmntsRepository.items.push(
      makeAnswerAttachment({
        answerId: newAnswer.id,
        attachmentId: new UniqueEntitieID('1')
      }),
      makeAnswerAttachment({
        answerId: newAnswer.id,
        attachmentId: new UniqueEntitieID('2')
      }),
    )
    
    await sut.execute({
       questionId: 'question01',
       authorId: 'author01'
    })

    expect(inMemoryAnswerRepository.items).toHaveLength(0)
    expect(inMemoryAnswerAttachmntsRepository.items).toHaveLength(0)
  })
  
  it('shuld not be able to delete a question from another user', async () => {
    const newAnswer = makeAnswer({
      authorId: new UniqueEntitieID('author02')
    }, new UniqueEntitieID('question01'))

    await inMemoryAnswerRepository.create(newAnswer)

    const result = await sut.execute({
      questionId: 'question01',
      authorId: 'author01',
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(NotAllowedError)
  })
})