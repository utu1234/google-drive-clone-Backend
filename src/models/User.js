// backend/src/models/User.js
export class User {
    constructor({ id, email, name, image_url, password, created_at }) {
        this.id = id;
        this.email = email;
        this.name = name;
        this.image_url = image_url;
        this.password = password;
        this.created_at = created_at;
    }
}
