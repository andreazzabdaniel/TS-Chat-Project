import { UniqueEntitieID } from "./unique-entitie-id"

export abstract class Entitie<Props>{
  private _id: UniqueEntitieID
  protected props: Props

  get id(){
    return this._id
  }

  protected constructor(props: Props, id?: UniqueEntitieID){
    this.props = props
    this._id = id ?? new UniqueEntitieID(id)
  }
}