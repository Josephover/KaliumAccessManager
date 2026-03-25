const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../data/users.json');

function readUsers() {
  try {
    if (!fs.existsSync(filePath)) {
      //Carga usuarios precargados si el archivo no existe
      const defaultUsers = [
        { id: 1, name: "UsuarioAdmin", role: "ADMIN", active: true },
        { id: 2, name: "UsuarioTech", role: "TECH", active: true },
        { id: 3, name: "UsuarioCliente", role: "USER", active: true }
      ];
      saveUsers(defaultUsers);
      return defaultUsers;
    }

    const data = fs.readFileSync(filePath, 'utf8').trim();
    
    if (!data) {
      const defaultUsers = [
        { id: 1, name: "UsuarioAdmin", role: "ADMIN", active: true },
        { id: 2, name: "UsuarioTech", role: "TECH", active: true },
        { id: 3, name: "UsuarioCliente", role: "USER", active: true }
      ];
      saveUsers(defaultUsers);
      return defaultUsers;
    }

    return JSON.parse(data);

  } catch (error) {
    console.error('Error leyendo usuarios:', error.message);
    return [];
  }
}

function saveUsers(users) {
  try {
    fs.writeFileSync(filePath, JSON.stringify(users, null, 2));
  } catch (error) {
    console.error('Error guardando usuarios:', error.message);
  }
}

module.exports = { readUsers, saveUsers };