# 🎸 Sistema de Gestión de Turnos - Sala de Ensayos

🌐 **Languages / Idiomas:**
Español | [English](README.md)

¡Bienvenido al **Sistema de Gestión de Turnos para Salas de Ensayo**! 🎧  
Esta aplicación permite a los músicos y bandas registrarse, iniciar sesión y reservar turnos para sus salas de ensayo de manera rápida y sin complicaciones.

El proyecto está estructurado con una arquitectura moderna de **Frontend (React)** y **Backend (Node.js + TypeScript)** para garantizar un rendimiento óptimo, escalabilidad y una gran experiencia de usuario.

---

## 🚀 Características Principales

* 🔐 **Autenticación Segura:** Registro e inicio de sesión de usuarios.
* 📅 **Gestión de Turnos:** Creación de reservas con selección de fecha, hora y estado.
* ❌ **Cancelación de Reservas:** Posibilidad de cancelar turnos agendados.
* 📱 **Diseño Reactivo:** Interfaz moderna, amigable y adaptada a dispositivos móviles.

---

## 🛠️ Tecnologías Utilizadas

### Backend (`/back`)
* **Entorno de ejecución:** [Node.js](https://nodejs.org/)
* **Lenguaje:** [TypeScript](https://www.typescriptlang.org/) (Tipado estático y robustez)
* **Framework Web:** [Express](https://expressjs.com/) (API REST estructurada)
* **ORM:** [TypeORM](https://typeorm.io/) (Mapeo de base de datos orientado a objetos)
* **Base de Datos:** [PostgreSQL](https://www.postgresql.org/)

### Frontend (`/front/AppointmentsFrontM3`)
* **Librería Principal:** [React](https://react.dev/) (SPA reactiva)
* **Herramienta de Construcción:** [Vite](https://vite.dev/) (Compilación ultrarrápida)
* **Enrutamiento:** [React Router Dom](https://reactrouter.com/)
* **Estilos:** [Styled-components](https://styled-components.com/) (CSS-in-JS)
* **Formularios:** [Formik](https://formik.org/) + [Yup](https://github.com/jquense/yup) (Validaciones robustas)
* **Peticiones HTTP:** [Axios](https://axios-http.com/)
* **Alertas Visuales:** [SweetAlert2](https://sweetalert2.github.io/)

---

## 📁 Estructura del Repositorio

```text
├── back/                      # Backend (Node.js + TS)
│   ├── src/
│   │   ├── config/            # Configuración de base de datos y variables de entorno
│   │   ├── controllers/       # Lógica de las rutas de la API
│   │   ├── entities/          # Modelos de TypeORM (User, Appointment, Credentials)
│   │   ├── routes/            # Definición de endpoints
│   │   ├── services/          # Reglas de negocio y comunicación con repositorios
│   │   └── index.ts           # Punto de entrada del servidor
│   └── .env.example           # Plantilla de configuración de entorno
│
└── front/
    └── AppointmentsFrontM3/   # Frontend (React + Vite)
        ├── src/
        │   ├── components/    # Componentes reutilizables (Botones, Tarjetas, etc.)
        │   ├── views/         # Páginas principales (Login, Register, Mis Turnos)
        │   └── main.jsx       # Punto de entrada de React
```

---

## ⚙️ Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:
1. **Node.js** (versión 18 o superior recomendada).
2. **PostgreSQL** corriendo en tu máquina local.

---

## 💻 Instalación y Configuración

Sigue estos pasos para poner a funcionar el proyecto en tu computadora:

### Paso 1: Configurar el Backend 🖥️

1. Abre una terminal y navega hasta la carpeta del backend:
   ```bash
   cd back
   ```
2. Instala las dependencias necesarias:
   ```bash
   npm install
   ```
3. Configura las variables de entorno. Duplica el archivo `.env.example` y renómbralo a `.env`:
   ```bash
   cp .env.example .env
   ```
4. Edita el archivo `.env` con las credenciales de tu base de datos PostgreSQL local:
   ```env
   PORT = 3000
   DB_HOST = localhost
   DB_PORT = 5432
   DB_USERNAME = tu_usuario_de_postgres
   DB_PASSWORD = tu_contraseña_de_postgres
   DB_DATABASE = nombre_de_tu_base_de_datos
   DB_SYNC = true
   DB_DROP = false
   DB_LOGGING = true
   ```
   > ⚠️ **Nota:** Asegúrate de crear la base de datos en tu PostgreSQL antes de iniciar el servidor (por ejemplo, usando pgAdmin o `CREATE DATABASE nombre_de_tu_base_de_datos;` en la terminal).

5. Inicia el servidor de desarrollo:
   ```bash
   npm run start
   ```
   *El backend estará escuchando en: `http://localhost:3000`*

---

### Paso 2: Configurar el Frontend 🎨

1. Abre otra ventana de la terminal y navega hasta la carpeta del frontend:
   ```bash
   cd front/AppointmentsFrontM3
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Inicia la aplicación en modo desarrollo:
   ```bash
   npm run dev
   ```
   *El frontend estará disponible en: `http://localhost:5173` (o el puerto que te indique la consola).*

---

## 🧪 ¿Cómo probar la aplicación? (Flujo de Uso)

Una vez que tengas ambos servidores corriendo:

1. **Abrir la App:** Entra a `http://localhost:5173` en tu navegador.
2. **Registrarse:** Ve a la sección de **Registro** y crea una nueva cuenta de usuario.
3. **Iniciar Sesión:** Usa las credenciales creadas para ingresar al sistema.
4. **Ver Turnos:** Al ingresar, verás la sección de **Mis Turnos**. Al ser una cuenta nueva, no tendrás reservas aún.
5. **Reservar un Turno:** Haz clic en **Nuevo Turno**, selecciona el día, la hora de tu preferencia y confirma la reserva. ¡Verás cómo aparece automáticamente en tu lista!
6. **Cancelar un Turno:** Si deseas anular una reserva, haz clic en el botón de cancelar dentro de la tarjeta del turno correspondiente. El estado cambiará visualmente a "Cancelado".
