import { Entitie } from "@/core/entities/entities"
import { UniqueEntitieID } from "@/core/entities/unique-entitie-id"

interface StudentProps{
  name: string
}

export class Student extends Entitie<StudentProps>{
  static create(props: StudentProps, id?: UniqueEntitieID) {
    const student = new Student(props, id)

    return student
  }
}