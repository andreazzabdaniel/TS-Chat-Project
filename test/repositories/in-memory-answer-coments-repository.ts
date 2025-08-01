import { PaginationParms } from "@/core/repositories/pagination-parms";
import { AnswerComentsRepository } from "@/domain/forum/application/repositories/answer-coments-repository";
import { AnswerComents } from "@/domain/forum/enterprise/entities/answer-coment";

export class InMemoryAnswerComentRepository implements AnswerComentsRepository{
  public items: AnswerComents[] = []

  async create(answerComent: AnswerComents): Promise<void> {
    this.items.push(answerComent)
  }

  async delete(answerComent: AnswerComents): Promise<void> {
   const itemIndex = this.items.findIndex(item => item.id == answerComent.id)

    this.items.splice(itemIndex, 1)
  }

  async findById(id: string): Promise<AnswerComents | null> {  
    const answerComent = this.items.find(item => item.id.toString() == id)

    if(!answerComent){
      return null
    }

    return answerComent
  }

  async findManyByAnswerId(answerId: string, { page }: PaginationParms): Promise<AnswerComents[]> {
    const answerComents = this.items
      .filter(item => item.answerId.toString() == answerId)
      .slice((page - 1) * 20, page * 20)

    return answerComents
  }
}