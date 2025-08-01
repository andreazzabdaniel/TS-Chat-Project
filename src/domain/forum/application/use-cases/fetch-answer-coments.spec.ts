import { FetchAnswerComentsUseCase } from './fetch-answer-coments'
import { UniqueEntitieID } from '@/core/entities/unique-entitie-id'
import { makeAnswerComent } from 'test/factory/make-answer-coment'
import { InMemoryAnswerComentRepository } from 'test/repositories/in-memory-answer-coments-repository'

let inMemoryAnswerComentRepository: InMemoryAnswerComentRepository 
let sut: FetchAnswerComentsUseCase

describe('Fetch Answers Coments', () => {
  beforeEach(() => {
    inMemoryAnswerComentRepository = new InMemoryAnswerComentRepository()
    sut = new FetchAnswerComentsUseCase(inMemoryAnswerComentRepository)
  })

  it('shuld be able to fetch answer coments', async () => {
    await inMemoryAnswerComentRepository.create(makeAnswerComent({
      answerId: new UniqueEntitieID('answerId01')
    }))
    await inMemoryAnswerComentRepository.create(makeAnswerComent({
      answerId: new UniqueEntitieID('answerId01')
    }))
    await inMemoryAnswerComentRepository.create(makeAnswerComent({
      answerId: new UniqueEntitieID('answerId01')
    }))

    const result = await sut.execute({
      answerId: 'answerId01',
      page: 1,
    })

    expect(result.value?.answerComents).toHaveLength(3)
  })

  it('shuld be able to fetch paginated answers coments', async () => {
    for(let i = 1; i <= 22; i++) {
      await inMemoryAnswerComentRepository.create(makeAnswerComent({
        answerId: new UniqueEntitieID('answerId01')
      }))
    }

    const result = await sut.execute({
      answerId: 'answerId01',
      page: 2,
    })

    expect(result.value?.answerComents).toHaveLength(2)
  })
})