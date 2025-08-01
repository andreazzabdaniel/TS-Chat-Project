import { PaginationParms } from "@/core/repositories/pagination-parms";
import { AnswerComents } from "../../enterprise/entities/answer-coment";

export interface AnswerComentsRepository{
  create(answerComent: AnswerComents): Promise<void>
  delete(answerComent: AnswerComents): Promise<void>
  findById(id: string): Promise< AnswerComents | null>
  findManyByAnswerId(answerId: string, parms: PaginationParms): Promise<AnswerComents[]>
}