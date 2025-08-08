
import { InMemoryAnswerRepository } from 'test/repositories/in-memory-answers-repository'
import { ComentOnAnswerUseCase } from './coment-on-answer'
import { makeAnswer } from 'test/factory/make-answer'
import { InMemoryAnswerComentRepository } from 'test/repositories/in-memory-answer-coments-repository'
import { InMemoryAnswerAttachmentRepository } from 'test/repositories/in-memory-answer-attachments-repository'

let inMemoryAnswerAttachmntsRepository: InMemoryAnswerAttachmentRepository
let inMemoryAnswerRepository: InMemoryAnswerRepository 
let inMemoryAnswerComentRepository: InMemoryAnswerComentRepository
let sut: ComentOnAnswerUseCase

describe('Create Answer Coment', () => {
  beforeEach(() => {
    inMemoryAnswerAttachmntsRepository = new InMemoryAnswerAttachmentRepository()
    inMemoryAnswerRepository = new InMemoryAnswerRepository(inMemoryAnswerAttachmntsRepository)
    inMemoryAnswerComentRepository = new InMemoryAnswerComentRepository
    sut = new ComentOnAnswerUseCase(inMemoryAnswerRepository, inMemoryAnswerComentRepository)
  })

  it('shuld be able to create answer coment', async () => {
    const answer = makeAnswer()

    await inMemoryAnswerRepository.create(answer)

    await sut.execute({
      answerId: answer.id.toString(),
      authorId: answer.authorId.toString(),
      content: 'test coment'
    })

    expect(inMemoryAnswerComentRepository.items[0].content).toEqual('test coment')
  })
})