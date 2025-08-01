import { PaginationParms } from "@/core/repositories/pagination-parms";
import { Question } from "../../enterprise/entities/question";

export interface QuestionRespository{
  findById(id: string): Promise< Question | null >
  findBySlug(slug: string): Promise< Question | null >
  create(question: Question): Promise<void>
  save(question: Question): Promise<void>
  delete(question: Question): Promise<void>
  findManyRecent(parms: PaginationParms): Promise<Question[]>
}