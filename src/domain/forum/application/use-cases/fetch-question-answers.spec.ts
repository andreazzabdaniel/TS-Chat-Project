import { InMemoryAnswerRepository } from 'test/repositories/in-memory-answers-repository'
import { FetchQuestionAnswersUseCase } from './fetch-question-answers'
import { makeAnswer } from 'test/factory/make-answer'
import { UniqueEntitieID } from '@/core/entities/unique-entitie-id'
import { InMemoryAnswerAttachmentRepository } from 'test/repositories/in-memory-answer-attachments-repository'

let inMemoryAnswerAttachmntsRepository: InMemoryAnswerAttachmentRepository
let inMemoryAnswerRepository: InMemoryAnswerRepository 
let sut: FetchQuestionAnswersUseCase

describe('Fetch Questions Answers', () => {
  beforeEach(() => {
    inMemoryAnswerAttachmntsRepository = new InMemoryAnswerAttachmentRepository()
    inMemoryAnswerRepository = new InMemoryAnswerRepository(inMemoryAnswerAttachmntsRepository)
    sut = new FetchQuestionAnswersUseCase(inMemoryAnswerRepository)
  })

  it('shuld be able to fetch question answers', async () => {
    await inMemoryAnswerRepository.create(makeAnswer({
      questionId: new UniqueEntitieID('questionId01')
    }))
    await inMemoryAnswerRepository.create(makeAnswer({
      questionId: new UniqueEntitieID('questionId01')
    }))
    await inMemoryAnswerRepository.create(makeAnswer({
      questionId: new UniqueEntitieID('questionId01')
    }))

    const result = await sut.execute({
      questionId: 'questionId01',
      page: 1,
    })

    expect(result.value?.answers).toHaveLength(3)
  })

  it('shuld be able to fetch paginated questions answers', async () => {
    for(let i = 1; i <= 22; i++) {
      await inMemoryAnswerRepository.create(makeAnswer({
        questionId: new UniqueEntitieID('questionId01')
      }))
    }

    const result = await sut.execute({
      questionId: 'questionId01',
      page: 2,
    })

    expect(result.value?.answers).toHaveLength(2)
  })
})