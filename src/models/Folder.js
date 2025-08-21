// backend/src/models/Folder.js
export class Folder {
    constructor({ id, name, owner_id, parent_id, is_deleted, created_at, updated_at }) {
        this.id = id;
        this.name = name;
        this.owner_id = owner_id;
        this.parent_id = parent_id;
        this.is_deleted = is_deleted;
        this.created_at = created_at;
        this.updated_at = updated_at;
    }
}
