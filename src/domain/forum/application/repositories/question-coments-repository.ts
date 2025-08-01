import { PaginationParms } from "@/core/repositories/pagination-parms";
import { QuestionComents } from "../../enterprise/entities/question-coment";

export interface QuestionComentsRepository{
  create(questionComent: QuestionComents): Promise<void>
  delete(questionComent: QuestionComents): Promise<void>
  findById(id: string): Promise<QuestionComents | null>
  findManyByQuestionId(questionId: string, parms: PaginationParms): Promise<QuestionComents[]>
}