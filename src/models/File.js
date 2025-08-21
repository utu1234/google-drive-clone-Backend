// backend/src/models/File.js
export class File {
    constructor({ id, name, mime_type, size_bytes, storage_key, owner_id, folder_id, version_id, checksum, is_deleted, created_at, updated_at }) {
        this.id = id;
        this.name = name;
        this.mime_type = mime_type;
        this.size_bytes = size_bytes;
        this.storage_key = storage_key;
        this.owner_id = owner_id;
        this.folder_id = folder_id;
        this.version_id = version_id;
        this.checksum = checksum;
        this.is_deleted = is_deleted;
        this.created_at = created_at;
        this.updated_at = updated_at;
    }
}
