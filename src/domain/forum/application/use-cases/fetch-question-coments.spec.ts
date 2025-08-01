import { FetchQuestionComentsUseCase } from './fetch-question-coments'
import { UniqueEntitieID } from '@/core/entities/unique-entitie-id'
import { InMemoryQestionComentRepository } from 'test/repositories/in-memory-question-coments-repository'
import { makeQuestionComent } from 'test/factory/make-question-coment'

let inMemoryQuestionComentRepository: InMemoryQestionComentRepository 
let sut: FetchQuestionComentsUseCase

describe('Fetch Questions Coments', () => {
  beforeEach(() => {
    inMemoryQuestionComentRepository = new InMemoryQestionComentRepository()
    sut = new FetchQuestionComentsUseCase(inMemoryQuestionComentRepository)
  })

  it('shuld be able to fetch question coments', async () => {
    await inMemoryQuestionComentRepository.create(makeQuestionComent({
      questionId: new UniqueEntitieID('questionId01')
    }))
    await inMemoryQuestionComentRepository.create(makeQuestionComent({
      questionId: new UniqueEntitieID('questionId01')
    }))
    await inMemoryQuestionComentRepository.create(makeQuestionComent({
      questionId: new UniqueEntitieID('questionId01')
    }))

    const result = await sut.execute({
      questionId: 'questionId01',
      page: 1,
    })

    expect(result.value?.questionComents).toHaveLength(3)
  })

  it('shuld be able to fetch paginated questions coments', async () => {
    for(let i = 1; i <= 22; i++) {
      await inMemoryQuestionComentRepository.create(makeQuestionComent({
        questionId: new UniqueEntitieID('questionId01')
      }))
    }

    const result = await sut.execute({
      questionId: 'questionId01',
      page: 2,
    })

    expect(result.value?.questionComents).toHaveLength(2)
  })
})