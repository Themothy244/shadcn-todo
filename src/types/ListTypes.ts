import type { Tags } from "./TagsTypes"

export interface CreateListDialogProps{
    tags: Tags[]
    onCreate: (listName: string, tag?: string ) => void
}