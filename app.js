const readline = require('readline');
const AccessManager = require('./services/AccessManager');
const User = require('./models/User');

const manager = new AccessManager();

console.log('[Kalium] Control al Sistema de Acceso Listo');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function menu() {
  console.log('\n1. Crear Usuario');
  console.log('2. Asignar Rol');
  console.log('3. Listar Usuarios');
  console.log('4. Validar Acceso');
  console.log('5. Salir');

  rl.question('Seleccione una opción: ', (option) => {
    switch(option) {
      case '1':
        rl.question('ID: ', id => {
          rl.question('Nombre: ', name => {
            rl.question('Rol (ADMIN, USER, TECH): ', role => {
              const user = new User(parseInt(id), name, role.toUpperCase(), true);
              manager.createUser(user);
              menu();
            });
          });
        });
        break;

      case '2':
        rl.question('ID Usuario: ', id => {
          rl.question('Nuevo Rol: ', role => {
            manager.assignRole(parseInt(id), role.toUpperCase());
            menu();
          });
        });
        break;

      case '3':
        manager.listUsers();
        menu();
        break;

      case '4':
        rl.question('ID Usuario: ', id => {
          rl.question('Servicio (basic/support/admin): ', service => {
            manager.validateKaliumAccess(parseInt(id), service);
            menu();
          });
        });
        break;

      case '5':
        rl.close();
        break;

      default:
        console.log('Opción inválida');
        menu();
    }
  });
}

menu();
