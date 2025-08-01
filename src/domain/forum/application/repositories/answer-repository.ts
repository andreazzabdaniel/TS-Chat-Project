import { PaginationParms } from "@/core/repositories/pagination-parms";
import { Answer } from "../../enterprise/entities/answer";

export interface AnswerRespository{
  findById(id: string): Promise<Answer | null>
  create(answer: Answer): Promise<void>
  delete(answer: Answer): Promise<void>
  save(answer: Answer): Promise<void>
  findManByQuestionId(questionId: string, pagination: PaginationParms): Promise<Answer[]>
}