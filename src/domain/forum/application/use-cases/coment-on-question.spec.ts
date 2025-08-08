import { InMemoryQuestionRepository } from 'test/repositories/in-memory-question-repository'
import { InMemoryQestionComentRepository } from 'test/repositories/in-memory-question-coments-repository'
import { ComentOnQuestionUseCase } from './coment-on-question'
import { makeQuestion } from 'test/factory/make-question'
import { InMemoryQuestionAttachmentRepository } from 'test/repositories/in-memory-question-attachment-repository'

let inMemoryQestionAttachmentRepository: InMemoryQuestionAttachmentRepository
let inMemoryQuestionRepository: InMemoryQuestionRepository 
let inMemoryQuestionComentRepository: InMemoryQestionComentRepository
let sut: ComentOnQuestionUseCase

describe('Create Question Coment', () => {
  beforeEach(() => {
    inMemoryQestionAttachmentRepository = new InMemoryQuestionAttachmentRepository()
    inMemoryQuestionRepository = new InMemoryQuestionRepository(inMemoryQestionAttachmentRepository)
    inMemoryQuestionComentRepository = new InMemoryQestionComentRepository
    sut = new ComentOnQuestionUseCase(inMemoryQuestionRepository, inMemoryQuestionComentRepository)
  })

  it('shuld be able to create question coment', async () => {
    const question = makeQuestion()

    await inMemoryQuestionRepository.create(question)

    await sut.execute({
      questionId: question.id.toString(),
      authorId: question.authorId.toString(),
      content: 'test coment'
    })

    expect(inMemoryQuestionComentRepository.items[0].content).toEqual('test coment')
  })
})