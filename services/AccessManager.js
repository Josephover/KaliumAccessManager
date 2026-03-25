const { readUsers, saveUsers } = require('../utils/DataManager');

const ROLES = {
  ADMIN: 'ADMIN',
  USER: 'USER',
  TECH: 'TECH'
};

class AccessManager {

  createUser(user) {
    try {
      const users = readUsers();
      
      if (users.find(u => u.id === user.id)) {
        console.log('Error:  ID de usuario ya existe');
        return;
      }
      
      users.push(user);
      saveUsers(users);
      console.log('Usuario creado correctamente');
    } catch (error) {
      console.log('Error: No se pudo crear el usuario - ' + error.message);
    }
  }

  assignRole(userId, role) {
    try {
      const users = readUsers();
      const user = users.find(u => u.id === userId);

      if (!user) {
        console.log('Error: Usuario no existente');
        return;
      }

      if (!ROLES[role]) {
        console.log('Error: Rol inválido');
        return;
      }

      user.role = role;
      saveUsers(users);
      console.log('Rol asignado correctamente');
    } catch (error) {
      console.log('Error: No se pudo asignar el rol - ' + error.message);
    }
  }

  listUsers() {
    try {
      const users = readUsers();
      
      if (users.length === 0) {
        console.log('No hay usuarios registrados');
        return;
      }
      
      console.log('Lista de usuarios:');
      users.forEach(u => {
        console.log(`${u.id} - ${u.name} - ${u.role} - Activo: ${u.active}`);
      });
    } catch (error) {
      console.log('Error: No se pudo listar usuarios - ' + error.message);
    }
  }

  validateKaliumAccess(userId, service) {
    try {
      const users = readUsers();
      const user = users.find(u => u.id === userId);

      if (!user) {
        console.log('Error: Usuario no existente');
        return;
      }

      if (!user.active) {
        console.log('Acceso denegado: Usuario inactivo');
        return;
      }

      // Acceso basado en rol y servicio
      if (user.role === 'ADMIN') {
        console.log('Acceso permitido (ADMIN)');
      } else if (user.role === 'TECH' && service === 'support') {
        console.log('Acceso permitido (TECH)');
      } else if (user.role === 'USER' && service === 'basic') {
        console.log('Acceso permitido (USER)');
      } else {
        console.log('Acceso denegado');
      }
    } catch (error) {
      console.log('Error: No se pudo validar acceso - ' + error.message);
    }
  }
}

module.exports = AccessManager;