# 🔐 Kalium Access Manager

**Sistema de Gestión de Accesos de Usuarios para Kalium**

Control de acceso a servicios internos basado en roles y permisos.

---

## 📋 Descripción General

Kalium Access Manager es un sistema CLI que simula la gestión de accesos de usuarios a servicios internos de Kalium. Proporciona funcionalidades para crear usuarios, asignar roles, validar accesos y mantener persistencia de datos en JSON.

---

## ✨ Características

- ✅ **Crear Usuarios** - Agregue nuevos usuarios al sistema
- ✅ **Asignar Roles** - Asigne roles ADMIN, USER o TECH a usuarios
- ✅ **Listar Usuarios** - Consulte todos los usuarios registrados
- ✅ **Validar Acceso** - Verifique permisos antes de acceder a servicios
- ✅ **Persistencia de Datos** - Almacenamiento en JSON
- ✅ **Control de Errores** - Manejo robusto de excepciones

---

## 🏗️ Estructura del Proyecto

```
KaliumAccessManager/
├── app.js                    # Punto de entrada (CLI interactivo)
├── models/
│   └── User.js              # Modelo de Usuario
├── services/
│   └── AccessManager.js     # Lógica de control de acceso
├── utils/
│   └── DataManager.js       # Persistencia de datos con JSON
├── data/
│   └── users.json           # Archivo de almacenamiento de usuarios
└── README.md                # Este archivo
```

---

## 👥 Roles Available

| Rol | Servicios Permitidos | Descripción |
|-----|--------|-------------|
| **ADMIN** | basic, support, admin | Acceso total a todos los servicios |
| **TECH** | basic, support | Acceso a servicios de soporte técnico |
| **USER** | basic | Acceso a servicios básicos |

---

## 📦 Usuarios Precargados

El sistema incluye 3 usuarios por defecto:

| ID | Nombre | Rol | Estado |
|----|--------|-----|--------|
| 1 | UsuarioAdmin | ADMIN | Activo ✓ |
| 2 | UsuarioTech | TECH | Activo ✓ |
| 3 | UsuarioCliente | USER | Activo ✓ |

---

## 🚀 Instalación y Ejecución

### Requisitos
- **Node.js** v14 o superior
- **npm** o **yarn**

### Pasos para ejecutar

1. **Navegar al directorio del proyecto:**
   ```bash
   cd KaliumAccessManager
   ```

2. **Ejecutar la aplicación:**
   ```bash
   node app.js
   ```

3. **Seleccionar una opción del menú:**
   ```
   [Kalium] Control al Sistema de Acceso Listo
   
   1. Crear Usuario
   2. Asignar Rol
   3. Listar Usuarios
   4. Validar Acceso
   5. Salir
   
   Seleccione una opción:
   ```

---

## Guía de Uso

### 1. Crear Usuario
```
Opción: 1
ID: 4
Nombre: NuevoUsuario
Rol: ADMIN
```
✓ Resultado: Usuario creado correctamente

### 2. Asignar Rol
```
Opción: 2
ID Usuario: 3
Nuevo Rol: TECH
```
✓ Resultado: Rol asignado correctamente

### 3. Listar Usuarios
```
Opción: 3
```
✓ Resultado:
```
Lista de usuarios:
1 - UsuarioAdmin - ADMIN - Activo: true
2 - UsuarioTech - TECH - Activo: true
3 - UsuarioCliente - USER - Activo: true
```

### 4. Validar Acceso
```
Opción: 4
ID Usuario: 1
Servicio: admin
```
✓ Resultado: ✓ Acceso permitido - Usuario: UsuarioAdmin (ADMIN) - Servicio: admin

---

##  Modelo de Datos

### Usuario (User)
```javascript
{
  id: Number,           // Identificador único del usuario
  name: String,         // Nombre del usuario
  role: String,         // Rol asignado (ADMIN | TECH | USER)
  active: Boolean       // Estado de actividad del usuario
}
```

---

##  Métodos Principales

### AccessManager

#### `createUser(user)`
Crea un nuevo usuario en el sistema.
- **Parámetro:** User (objeto)
- **Errores:** ID duplicado, usuario no válido

#### `assignRole(userId, role)`
Asigna un rol a un usuario existente.
- **Parámetros:** userId (Number), role (String: ADMIN | TECH | USER)
- **Errores:** Usuario no existente, rol inválido

#### `listUsers()`
Lista todos los usuarios registrados.
- **Salida:** Tabla de usuarios con sus detalles

#### `validateKaliumAccess(userId, service)`
Valida si un usuario tiene acceso a un servicio específico.
- **Parámetros:** userId (Number), service (String: basic | support | admin)
- **Retorna:** Boolean (true/false)
- **Validaciones:**
  - ✓ Usuario debe existir
  - ✓ Usuario debe estar activo
  - ✓ Rol debe tener permisos para el servicio

#### `checkAccess(userId, service)`
Alias del método validateKaliumAccess.

---

## 🚨 Manejo de Errores

El sistema maneja los siguientes errores:

| Error | Causa |
|-------|-------|
| **Usuario no existente** | ID del usuario no encontrado |
| **Rol inválido** | Rol no es ADMIN, TECH o USER |
| **Acceso denegado: Usuario inactivo** | El usuario está marcado como inactivo |
| **Acceso denegado** | El rol no tiene permisos para el servicio |
| **Error de persistencia** | Problemas al leer/escribir el archivo JSON |

---

##  Persistencia de Datos

Los datos se almacenan en formato JSON en el archivo `data/users.json`:

```json
[
  {
    "id": 1,
    "name": "UsuarioAdmin",
    "role": "ADMIN",
    "active": true
  },
  {
    "id": 2,
    "name": "UsuarioTech",
    "role": "TECH",
    "active": true
  },
  {
    "id": 3,
    "name": "UsuarioCliente",
    "role": "USER",
    "active": true
  }
]
```

---

## 🔐 Lógica de Control de Acceso

### Matriz de Permisos

```
┌─────────┬──────────┬─────────┬────────┐
│ Rol     │ basic    │ support │ admin  │
├─────────┼──────────┼─────────┼────────┤
│ ADMIN   │    ✓     │    ✓    │   ✓    │
│ TECH    │    ✓     │    ✓    │   ✗    │
│ USER    │    ✓     │    ✗    │   ✗    │
└─────────┴──────────┴─────────┴────────┘
```

### Proceso de Validación

1. **Verificar existencia del usuario**
2. **Verificar estado activo del usuario**
3. **Validar rol asignado**
4. **Comprobar permisos del rol para el servicio solicitado**

---

## 📝 Ejemplos de Uso

### Ejemplo 1: UsuarioAdmin accede a servicio admin
```
ID Usuario: 1
Servicio: admin
Resultado: ✓ Acceso permitido - Usuario: UsuarioAdmin (ADMIN) - Servicio: admin
```

### Ejemplo 2: UsuarioCliente intenta acceder a support
```
ID Usuario: 3
Servicio: support
Resultado: ✗ Acceso denegado - Rol USER no tiene permiso para servicio support
```

### Ejemplo 3: Usuario inactivo intenta acceder
```
ID Usuario: 4 (activo = false)
Servicio: basic
Resultado: Acceso denegado: Usuario inactivo
```
---

##  Tecnologías Utilizadas

- **Node.js** - Entorno de ejecución JavaScript del lado del servidor
- **ES6 Classes** - Para estructura orientada a objetos
- **File System (fs)** - Para persistencia de datos
- **Readline** - Para interfaz de línea de comandos interactiva

---

##  Cumplimiento de Requisitos

- ✅ Sistema: **KaliumAccessManager**
- ✅ Clase principal: **AccessManager**
- ✅ Modelo obligatorio: **User** (id, name, role, active)
- ✅ Método obligatorio: **validateKaliumAccess(userId, service)**
- ✅ Mensaje de inicio: **[Kalium] Control al Sistema de Acceso Listo**
- ✅ 3 usuarios precargados con roles ADMIN, TECH, USER
- ✅ Manejo de errores: Usuario no existente, rol inválido, acceso denegado
- ✅ Persistencia: JSON (users.json)
- ✅ Lógica de control de acceso basada en rol y servicio

---

##  Información Técnica

| Propiedad | Valor |
|-----------|-------|
| Versión | 1.0.0 |
| Node.js | v14+ |
| Tipo | CLI Application |
| Almacenamiento | JSON |
| Licencia | Open Source |

---

##  Solución de Problemas

### El archivo de usuarios no se crea automáticamente
- ✓ Se crearán automáticamente con los 3 usuarios precargados al primera ejecución

### Error al leer/escribir datos
- Verifique que la carpeta `data/` existe
- Confirme permisos de escritura en la carpeta del proyecto

### Usuario no aparece después de crear
- Verifique que el ID sea único y diferente de usuarios existentes
- Intente listar usuarios después de crear

---

**Creado por:** Josephover
**Fecha:** 2026  
**Estado:** ✅ Listo para Producción
