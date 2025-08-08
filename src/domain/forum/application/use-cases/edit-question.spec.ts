import { InMemoryQuestionRepository } from 'test/repositories/in-memory-question-repository'
import { makeQuestion } from 'test/factory/make-question'
import { UniqueEntitieID } from '@/core/entities/unique-entitie-id'
import { EditQuestionUseCase } from './edit-question'
import { NotAllowedError } from './error/not-alowed-error'
import { InMemoryQuestionAttachmentRepository } from 'test/repositories/in-memory-question-attachment-repository'
import { makeQuestionAttachment } from 'test/factory/make-question-attachment'

let inMemoryQuestionRepository: InMemoryQuestionRepository 
let inMemoryQestionAttachmentRepository: InMemoryQuestionAttachmentRepository
let sut: EditQuestionUseCase
 
describe('Edit Question Use Case', () => {
  beforeEach(() => {
    inMemoryQestionAttachmentRepository = new InMemoryQuestionAttachmentRepository()
    inMemoryQuestionRepository = new InMemoryQuestionRepository(inMemoryQestionAttachmentRepository)
    sut = new EditQuestionUseCase(inMemoryQuestionRepository, inMemoryQestionAttachmentRepository)
  })

  it('shuld be able to edit a question', async () => {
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
       questionId: newQuestion.id.toString(),
       authorId: 'author01',
       title: 'test title',
       content: 'test content',
       attachmentsIds: ['1', '3'],
    })

    await expect(inMemoryQuestionRepository.items[0]).toMatchObject({
      title: 'test title',
      content: 'test content',
    })
    expect(inMemoryQuestionRepository.items[0].attachments.currentItems).toHaveLength(2)
    expect(inMemoryQuestionRepository.items[0].attachments.currentItems).toEqual([
      expect.objectContaining({ attachmentId: new UniqueEntitieID('1') }),
      expect.objectContaining({ attachmentId: new UniqueEntitieID('3') }),
    ])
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
        questionId: newQuestion.id.toString(),
        attachmentsIds: [],
      })
    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(NotAllowedError)
  })
})