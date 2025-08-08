import { UniqueEntitieID } from '@/core/entities/unique-entitie-id'
import { InMemoryAnswerRepository } from 'test/repositories/in-memory-answers-repository'
import { makeAnswer } from 'test/factory/make-answer'
import { InMemoryQuestionRepository } from 'test/repositories/in-memory-question-repository'
import { ChoseQuestionBestAnswerUseCase } from './chose-question-best-answer'
import { makeQuestion } from 'test/factory/make-question'
import { NotAllowedError } from './error/not-alowed-error'
import { InMemoryQuestionAttachmentRepository } from 'test/repositories/in-memory-question-attachment-repository'
import { InMemoryAnswerAttachmentRepository } from 'test/repositories/in-memory-answer-attachments-repository'

let inMemoryAnswerAttachmntsRepository: InMemoryAnswerAttachmentRepository
let inMemoryQestionAttachmentRepository: InMemoryQuestionAttachmentRepository
let inMemoryAnswerRepository: InMemoryAnswerRepository 
let inMemoryQuestionRepository: InMemoryQuestionRepository
let sut: ChoseQuestionBestAnswerUseCase

describe('Chose Question Best Answer', () => {
  beforeEach(() => {
    inMemoryAnswerAttachmntsRepository = new InMemoryAnswerAttachmentRepository()
    inMemoryQestionAttachmentRepository = new InMemoryQuestionAttachmentRepository()
    inMemoryAnswerRepository = new InMemoryAnswerRepository(inMemoryAnswerAttachmntsRepository)
    inMemoryQuestionRepository = new InMemoryQuestionRepository(inMemoryQestionAttachmentRepository)
    sut = new ChoseQuestionBestAnswerUseCase(inMemoryQuestionRepository, inMemoryAnswerRepository)
  })

  it('shuld be able to chose question best answer', async () => {
    const question = makeQuestion()
    const answer = makeAnswer({
      questionId: question.id
    })

    await inMemoryQuestionRepository.create(question)
    await inMemoryAnswerRepository.create(answer)
    
    await sut.execute({
      answerId: answer.id.toString(),
      authorId: question.authorId.toString(),
    })

    expect(inMemoryQuestionRepository.items[0].bestAnswerId).toEqual(answer.id)
  })
  
  it('shuld not be able to chose another user question best answer', async () => {
    const question = makeQuestion({
      authorId: new UniqueEntitieID('author01')
    })
    const answer = makeAnswer({
      questionId: question.id
    })

    await inMemoryQuestionRepository.create(question)
    await inMemoryAnswerRepository.create(answer)
    
    const result = await sut.execute({
      answerId: answer.id.toString(),
      authorId: 'author02',
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(NotAllowedError)
  })
})