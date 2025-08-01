import { Entitie } from "@/core/entities/entities"
import { UniqueEntitieID } from "@/core/entities/unique-entitie-id"

interface InstructorProps{
  name: string
}

export class Instructor extends Entitie<InstructorProps>{
  static create(props: InstructorProps, id?: UniqueEntitieID) {
    const instructor = new Instructor(props, id)

    return instructor
  }
}