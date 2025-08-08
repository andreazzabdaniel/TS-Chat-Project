import { InMemoryQuestionRepository } from 'test/repositories/in-memory-question-repository'
import { makeQuestion } from 'test/factory/make-question'
import { FetchRecentQuestionsUseCase } from './fetch-recent-questions'
import { InMemoryQuestionAttachmentRepository } from 'test/repositories/in-memory-question-attachment-repository'

let inMemoryQestionAttachmentRepository: InMemoryQuestionAttachmentRepository
let inMemoryQuestionRepository: InMemoryQuestionRepository 
let sut: FetchRecentQuestionsUseCase

describe('Fetch Recent Questions', () => {
  beforeEach(() => {
    inMemoryQestionAttachmentRepository = new InMemoryQuestionAttachmentRepository()
    inMemoryQuestionRepository = new InMemoryQuestionRepository(inMemoryQestionAttachmentRepository)
    sut = new FetchRecentQuestionsUseCase(inMemoryQuestionRepository)
  })

  it('shuld be able to fetch recent questions', async () => {
    await inMemoryQuestionRepository.create(makeQuestion({createdAt: new Date(2022, 0, 20)}))
    await inMemoryQuestionRepository.create(makeQuestion({createdAt: new Date(2022, 0, 18)}))
    await inMemoryQuestionRepository.create(makeQuestion({createdAt: new Date(2022, 0, 24)}))

    const result = await sut.execute({
      page: 1,
    })

    expect(result.value?.questions).toEqual([
      expect.objectContaining({ createdAt: new Date(2022, 0, 24)}),
      expect.objectContaining({ createdAt: new Date(2022, 0, 20)}),
      expect.objectContaining({ createdAt: new Date(2022, 0, 18)}),
    ])
  })

  it('shuld be able to fetch paginated recent questions', async () => {
    for(let i = 1; i <= 22; i++) {
      await inMemoryQuestionRepository.create(makeQuestion())
    }

    const result = await sut.execute({
      page: 2,
    })

    expect(result.value?.questions).toHaveLength(2)
  })
})