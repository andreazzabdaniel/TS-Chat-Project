import { InMemoryAnswerComentRepository } from 'test/repositories/in-memory-answer-coments-repository'
import { DeleteAnswerComentUseCase } from './delete-answer-coment'
import { UniqueEntitieID } from '@/core/entities/unique-entitie-id'
import { makeAnswerComent } from 'test/factory/make-answer-coment'
import { NotAllowedError } from './error/not-alowed-error'

let inMemoryAnswerComentRepository: InMemoryAnswerComentRepository
let sut: DeleteAnswerComentUseCase

describe('Delete Answer Coment', () => {
  beforeEach(() => {
    inMemoryAnswerComentRepository = new InMemoryAnswerComentRepository()
    sut = new DeleteAnswerComentUseCase(inMemoryAnswerComentRepository)
  })

  it('shuld be able to delete answer coment', async () => {
    const answerComent = makeAnswerComent()

    await inMemoryAnswerComentRepository.create(answerComent)

    await sut.execute({
      answerComentId: answerComent.id.toString(),
      authorId: answerComent.authorId.toString(),
    })

    expect(inMemoryAnswerComentRepository.items).toHaveLength(0)
  })

  it('shuld not be able to delete another user answer coment', async () => {
    const answerComent = makeAnswerComent({
      authorId: new UniqueEntitieID('author01'),
    })

    await inMemoryAnswerComentRepository.create(answerComent)

    const result = await sut.execute({
      answerComentId: answerComent.id.toString(),
      authorId: 'author1',
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(NotAllowedError)
  })
})