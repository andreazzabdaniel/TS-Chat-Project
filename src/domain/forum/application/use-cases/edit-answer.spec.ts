import { makeAnswer } from 'test/factory/make-answer'
import { UniqueEntitieID } from '@/core/entities/unique-entitie-id'
import { EditAnswerUseCase } from './edit-answer'
import { InMemoryAnswerRepository } from 'test/repositories/in-memory-answers-repository'
import { NotAllowedError } from './error/not-alowed-error'
import { InMemoryAnswerAttachmentRepository } from 'test/repositories/in-memory-answer-attachments-repository'
import { makeAnswerAttachment } from 'test/factory/make-answer-attachment'

let inMemoryAnswerAttachmntsRepository: InMemoryAnswerAttachmentRepository
let inMemoryAnswerRepository: InMemoryAnswerRepository 
let sut: EditAnswerUseCase
 
describe('Edit Answer Use Case', () => {
  beforeEach(() => {
    inMemoryAnswerAttachmntsRepository = new InMemoryAnswerAttachmentRepository()
    inMemoryAnswerRepository = new InMemoryAnswerRepository(inMemoryAnswerAttachmntsRepository)
    sut = new EditAnswerUseCase(inMemoryAnswerAttachmntsRepository, inMemoryAnswerRepository)
  })

  it('shuld be able to edit a answer', async () => {
    const newAnswer = makeAnswer({
      authorId: new UniqueEntitieID('author01')
    }, new UniqueEntitieID('answer01'))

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
       answerId: newAnswer.id.toString(),
       authorId: 'author01',
       content: 'test content',
       attachmentsIds: ['1', '3']
    })

    await expect(inMemoryAnswerRepository.items[0]).toMatchObject({
      content: 'test content',
    })
    expect(inMemoryAnswerRepository.items[0].attachment.currentItems).toHaveLength(2)
    expect(inMemoryAnswerRepository.items[0].attachment.currentItems).toEqual([
      expect.objectContaining({ attachmentId: new UniqueEntitieID('1') }),
      expect.objectContaining({ attachmentId: new UniqueEntitieID('3') }),
    ])
  })
  
  it('shuld not be able to edit a answer from another user', async () => {
    const newAnswer = makeAnswer({
      authorId: new UniqueEntitieID('author01')
    }, new UniqueEntitieID('answer01'))

    await inMemoryAnswerRepository.create(newAnswer)

      const result = await sut.execute({
        authorId: 'author02',
        content: 'test content',
        answerId: newAnswer.id.toString(),
        attachmentsIds: []
      })
    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(NotAllowedError)
  })
})