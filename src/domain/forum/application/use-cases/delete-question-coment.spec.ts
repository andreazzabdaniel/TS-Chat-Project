import { InMemoryQestionComentRepository } from 'test/repositories/in-memory-question-coments-repository'
import { DeleteQuestionComentUseCase } from './delete-question-coment'
import { makeQuestionComent } from 'test/factory/make-question-coment'
import { UniqueEntitieID } from '@/core/entities/unique-entitie-id'
import { NotAllowedError } from './error/not-alowed-error'

let inMemoryQuestionComentRepository: InMemoryQestionComentRepository
let sut: DeleteQuestionComentUseCase

describe('Delete Question Coment', () => {
  beforeEach(() => {
    inMemoryQuestionComentRepository = new InMemoryQestionComentRepository
    sut = new DeleteQuestionComentUseCase( inMemoryQuestionComentRepository)
  })

  it('shuld be able to delete question coment', async () => {
    const questionComent = makeQuestionComent()

    await inMemoryQuestionComentRepository.create(questionComent)

    await sut.execute({
      questionComentId: questionComent.id.toString(),
      authorId: questionComent.authorId.toString(),
    })

    expect(inMemoryQuestionComentRepository.items).toHaveLength(0)
  })

  it('shuld not be able to delete another user question coment', async () => {
    const questionComent = makeQuestionComent({
      authorId: new UniqueEntitieID('author01')
    })

    await inMemoryQuestionComentRepository.create(questionComent)

    const result = await sut.execute({
      questionComentId: questionComent.id.toString(),
      authorId: 'author1',
    })
    
    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(NotAllowedError)
  })
})