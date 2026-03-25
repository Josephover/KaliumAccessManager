class User {
  constructor(id, name, role, active = true) {
    this.id = id;
    this.name = name;
    this.role = role;
    this.active = active;
  }
}

module.exports = User;