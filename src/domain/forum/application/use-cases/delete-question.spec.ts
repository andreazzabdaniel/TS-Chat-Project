import { InMemoryQuestionRepository } from 'test/repositories/in-memory-question-repository'
import { makeQuestion } from 'test/factory/make-question'
import { DeleteQuestionUseCase } from './delete-question'
import { UniqueEntitieID } from '@/core/entities/unique-entitie-id'
import { NotAllowedError } from './error/not-alowed-error'
import { InMemoryQuestionAttachmentRepository } from 'test/repositories/in-memory-question-attachment-repository'
import { makeQuestionAttachment } from 'test/factory/make-question-attachment'

let inMemoryQestionAttachmentRepository: InMemoryQuestionAttachmentRepository
let inMemoryQuestionRepository: InMemoryQuestionRepository
let sut: DeleteQuestionUseCase

describe('Delete Question Use Case', () => {
  beforeEach(() => {
    inMemoryQestionAttachmentRepository = new InMemoryQuestionAttachmentRepository()
    inMemoryQuestionRepository = new InMemoryQuestionRepository(inMemoryQestionAttachmentRepository)
    sut = new DeleteQuestionUseCase(inMemoryQuestionRepository)
  })

  it('shuld be able to delete a question', async () => {
    const newQuestion = makeQuestion({
      authorId: new UniqueEntitieID('author01')
    }, new UniqueEntitieID('question01'))

    await inMemoryQuestionRepository.create(newQuestion)

    inMemoryQestionAttachmentRepository.items.push(
      makeQuestionAttachment({
        questionId: newQuestion.id,
        attachmentId: new UniqueEntitieID('1')
      }),
      makeQuestionAttachment({
        questionId: newQuestion.id,
        attachmentId: new UniqueEntitieID('2')
      }),
    )

    await sut.execute({
       questionId: 'question01',
       authorId: 'author01'
    })

    expect(inMemoryQuestionRepository.items).toHaveLength(0)
    expect(inMemoryQestionAttachmentRepository.items).toHaveLength(0)
  })
  
  it('shuld not be able to delete a question from another user', async () => {
    const newQuestion = makeQuestion({
      authorId: new UniqueEntitieID('author02')
    }, new UniqueEntitieID('question01'))

    await inMemoryQuestionRepository.create(newQuestion)

    const result = await sut.execute({
      questionId: 'question01',
      authorId: 'author01'
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(NotAllowedError)
  })
})