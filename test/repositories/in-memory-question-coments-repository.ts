import { PaginationParms } from "@/core/repositories/pagination-parms";
import { QuestionComentsRepository } from "@/domain/forum/application/repositories/question-coments-repository";
import { QuestionComents } from "@/domain/forum/enterprise/entities/question-coment";

export class InMemoryQestionComentRepository implements QuestionComentsRepository{
  public items: QuestionComents[] = []

  async create(questionComent: QuestionComents): Promise<void> {
    this.items.push(questionComent)
  }
  
  async delete(questionComent: QuestionComents): Promise<void> {
   const itemIndex = this.items.findIndex(item => item.id == questionComent.id)

    this.items.splice(itemIndex, 1)
  }

  async findById(id: string): Promise<QuestionComents | null> {
   const questionComent = this.items.find(item => item.id.toString() == id)

    if(!questionComent){
      return null
    }

    return questionComent
  } 
  
  async findManyByQuestionId(questionId: string, { page }: PaginationParms): Promise<QuestionComents[]> {
    const questionComents = this.items
      .filter(item => item.questionId.toString() == questionId)
      .slice((page - 1) * 20, page * 20)

    return questionComents
  }
}