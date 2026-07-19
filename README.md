# Pokédex

Aplicación móvil desarrollada con React Native y TypeScript que consume la
[PokéAPI](https://pokeapi.co/) para mostrar un listado paginado de Pokémon y el
detalle de cada uno. La aplicación utiliza una estrategia offline-first: los
datos obtenidos de la API se almacenan localmente en SQLite y pueden consultarse
cuando el dispositivo no tiene conexión.

## Funcionalidades

- Listado de Pokémon con carga incremental.
- Imágenes oficiales, nombre y número de cada Pokémon.
- Pantalla de detalle con tipos, habilidades, medidas y estadísticas.
- Persistencia local del listado, metadatos de paginación y detalles visitados.
- Recuperación automática de información local cuando no hay conexión.
- Notificación global del estado de conectividad.
- Manejo de estados de carga, error, lista vacía y reintento.
- Interfaz adaptable mediante `viewPort` y áreas seguras del dispositivo.
- Cadenas de texto centralizadas con i18next.

## Requisitos

- Node.js 22.11 o superior.
- npm.
- JDK y Android Studio con el SDK de Android configurado.
- Para iOS: macOS, Xcode y CocoaPods.
- Un emulador activo o un dispositivo físico con depuración habilitada.

Antes de continuar, se recomienda completar la guía oficial de
[configuración del entorno de React Native](https://reactnative.dev/docs/set-up-your-environment).

## Instalación

Clonar el repositorio, acceder a la carpeta del proyecto e instalar las
dependencias:

```bash
git clone <URL_DEL_REPOSITORIO>
cd pokedex
npm install
```

En iOS también es necesario instalar las dependencias nativas:

```bash
cd ios
bundle install
bundle exec pod install
cd ..
```

Este paso debe repetirse cuando cambien dependencias con código nativo, como
Nitro SQLite.

## Ejecución

Iniciar Metro desde la raíz del proyecto:

```bash
npm start
```

En otra terminal, ejecutar la plataforma requerida:

```bash
# Android
npm run android

# iOS, únicamente desde macOS
npm run ios
```

La primera compilación puede tardar más porque Nitro Modules y Nitro SQLite
compilan código nativo para las arquitecturas del dispositivo.

### Compilación Android sin instalar la aplicación

En Windows:

```powershell
cd android
.\gradlew.bat app:assembleDebug
```

En macOS o Linux:

```bash
cd android
./gradlew app:assembleDebug
```

El APK de depuración se genera en
`android/app/build/outputs/apk/debug/app-debug.apk`.

## Calidad y pruebas

Ejecutar el análisis estático:

```bash
npm run lint
```

Ejecutar las pruebas con Jest:

```bash
npm test
```

La suite incluye una prueba de humo del componente principal, pruebas de las
utilidades responsivas y de extracción de IDs, y pruebas del repositorio de
Pokémon. Estas últimas validan lecturas, escrituras transaccionales, consultas
por id o nombre y manejo de registros inexistentes o corruptos. La cobertura
automatizada aún puede ampliarse con pruebas de hooks, paginación, migraciones y
escenarios de integración sin conexión.

## Arquitectura

La solución separa presentación, estado remoto, lógica de negocio y
persistencia local:

```text
src/
├── components/      Componentes visuales por funcionalidad y compartidos
├── database/        Conexión Nitro SQLite, esquema y migraciones
├── hooks/           Lógica reutilizable, paginación y resolución offline
├── lib/             Configuración base de red y URLs compartidas
├── models/          Modelos de dominio y tema visual
├── navigation/      Navegación principal
├── repositories/    Acceso unificado a la información persistida
├── screens/         Composición de pantallas
├── services/        Endpoints de PokéAPI con RTK Query
├── store/           Redux Store y slices
├── translations/    Configuración y recursos de i18next
└── utils/           Tipos, constantes y utilidades generales
```

### Flujo de datos

1. La pantalla utiliza `usePokemonState`, que concentra el acceso a los
   servicios de Pokémon.
2. RTK Query consulta PokéAPI cuando existe conexión y administra caché,
   deduplicación, estados de carga y paginación.
3. `useOfflineQuery` entrega primero la mejor información disponible y persiste
   una respuesta remota válida.
4. `pokemonRepository` abstrae las consultas y escrituras locales.
5. Nitro SQLite almacena el listado, sus metadatos de paginación y los detalles
   consultados.
6. Sin conexión, las consultas remotas se omiten y la interfaz utiliza el último
   snapshot local disponible.

### Decisiones técnicas

- **RTK Query para datos remotos:** evita mantener manualmente estados de carga,
  error y caché. El endpoint del listado combina páginas sin duplicar Pokémon.
- **Repositorio local:** desacopla la UI y los hooks del motor de persistencia.
  Esto facilita cambiar el esquema o probar la lógica sin modificar pantallas.
- **Nitro SQLite:** se eligió sobre un almacenamiento simple de clave-valor para
  demostrar persistencia estructurada, consultas por id o nombre, índices,
  migraciones y consistencia transaccional.
- **Escrituras transaccionales:** el listado y sus metadatos se reemplazan como
  una sola operación para evitar snapshots incompletos.
- **Componentes de pantalla pequeños:** `HomeScreen` y
  `PokemonDetailsScreen` se limitan a componer componentes; la lista utiliza el
  componente genérico `AppList`.
- **Lista optimizada:** `AppList` soporta carga incremental, encabezado, pie,
  refresh, estados vacíos y `getItemLayout` cuando los elementos tienen altura
  fija.
- **Tipos centralizados:** los tipos compartidos se encuentran en
  `src/utils/types.ts`.
- **Diseño adaptable:** tamaños, espacios y tipografías se calculan mediante
  `viewPort`; los colores se centralizan en `models/Theme.ts`.

## Servicios utilizados

La aplicación consume los siguientes recursos públicos:

- `GET https://pokeapi.co/api/v2/pokemon?limit={limit}&offset={offset}`:
  listado paginado.
- `GET https://pokeapi.co/api/v2/pokemon/{id|name}`: detalle por id o nombre.
- `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/{id}.png`:
  ilustraciones oficiales utilizadas en las tarjetas.

## Librerías principales

| Librería | Uso y justificación |
| --- | --- |
| React Native | Desarrollo móvil nativo multiplataforma. |
| TypeScript | Tipado estático y contratos explícitos entre capas. |
| Redux Toolkit | Configuración predecible del estado global. |
| RTK Query | Consumo de PokéAPI, caché remota, deduplicación y paginación. |
| React Redux | Integración del store con React. |
| React Navigation | Navegación tipada entre listado y detalle. |
| Nitro SQLite | Base de datos local rápida para la estrategia offline-first. |
| Nitro Modules | Infraestructura nativa requerida por Nitro SQLite. |
| NetInfo | Detección de conectividad y control de consultas remotas. |
| react-native-safe-area-context | Respeto de status bar, notch y navegación del sistema. |
| react-native-screens | Integración nativa y optimización de pantallas de navegación. |
| i18next / react-i18next | Centralización y futura internacionalización de textos. |
| Jest / React Native Testing Library | Pruebas unitarias y de comportamiento de componentes desde la perspectiva del usuario. |
| ESLint / Prettier | Calidad y consistencia del código. |

## Funcionamiento offline

La base `pokedex.db` se inicializa antes de montar la navegación. Su esquema está
versionado y contiene:

- `pokemon_list`: Pokémon cargados y posición dentro del listado.
- `pokemon_list_metadata`: total y enlaces de paginación del último snapshot.
- `pokemon_details`: respuesta completa de cada detalle visitado.
- `app_meta`: versión aplicada de la base de datos.

Para verificar el comportamiento:

1. Abrir la aplicación con conexión.
2. Cargar varias páginas y visitar algunos detalles.
3. Activar el modo avión.
4. Reiniciar la aplicación.
5. Confirmar que el listado y los detalles visitados continúan disponibles y
   que se muestra la notificación de estado sin conexión.

## Evidencia de funcionamiento

Se recomienda almacenar la evidencia en `docs/evidence/` y agregarla aquí antes
de entregar el assessment:

- Captura del listado con varias páginas cargadas.
- Captura de la pantalla de detalle.
- Captura o video del reinicio de la aplicación en modo avión mostrando datos
  persistidos.
- Captura de la notificación de conexión restaurada.

Ejemplo para incluir una captura cuando esté disponible:

```markdown
![Listado de Pokémon](docs/evidence/pokemon-list.png)
```

> Pendiente de entrega: adjuntar las capturas o el video ejecutados sobre un
> dispositivo o emulador. No se incluyen evidencias generadas artificialmente.

## Pendientes, trade-offs y mejoras futuras

- Ampliar la cobertura de pruebas unitarias y agregar pruebas de integración y
  end-to-end.
- Implementar expiración o política de actualización de registros locales; por
  ahora se conserva el último snapshot válido.
- Agregar sincronización explícita y resolución de conflictos si en el futuro
  existen operaciones de escritura remotas.
- Incorporar búsqueda, filtros y favoritos persistidos.
- Agregar accesibilidad avanzada y pruebas con lectores de pantalla.
- Añadir traducción inglesa; la infraestructura ya está preparada con i18next.
- Probar y automatizar la compilación iOS desde macOS.
- Reducir el tamaño del APK mediante builds por ABI o Android App Bundle; Nitro
  SQLite agrega código nativo a la aplicación.
- La estrategia actual persiste detalles bajo demanda: un Pokémon nunca visitado
  no estará disponible offline hasta haber sido consultado al menos una vez.

## Recursos visuales

El icono maestro de la aplicación está disponible en `assets/app-icon.png`. Los
tamaños requeridos por Android e iOS se encuentran en sus respectivos catálogos
de recursos nativos.
