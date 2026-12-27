import type { Unit } from '../../types'
import { mc, ord, unit, voz } from '../builders'
import { codeBasics } from './basics'
import { codeBeginner2, codeIntermediate2 } from './extra'
import { codeStage1Beginner, codeStage1Intermediate, codeStage2 } from './codeStages'
import { codeMore1Beginner, codeMore1Intermediate, codeMore2 } from './codeMore1'
import { codeStage3 } from './codeMore3'

const byLevel = (list: typeof codeStage2, adv: boolean) => list.filter((u) => (u.level === 'advanced') === adv)

// Lecciones del curso (se cargan solo al abrir el curso)

export const units: Unit[] = [
    codeBasics,
    unit('code', 'beginner', 'Fundamentos', 'Variables, tipos, condicionales y bucles', [
      {
        title: 'Variables',
        emoji: '📦',
        exercises: [
          mc('¿Qué es una variable?', ['Un nombre que guarda un valor', 'Un error del programa', 'Un tipo de bucle', 'Un archivo'], 'Un nombre que guarda un valor'),
          mc('¿Qué valor tiene x al final?', ['7', '5', '2', 'x + 2'], '7', { display: 'let x = 5;\nx = x + 2;', code: true }),
          ord('Ordena: declara una constante llamada pi', 'JavaScript', 'const pi = 3.14', ['==', 'if', '('], { code: true }),
          voz('📦', 'Una «caja» con nombre que guarda un dato', ['variable', 'a variable'], 'variable'),
          mc('¿Cuál es un nombre de variable válido?', ['userName', '2nombre', 'mi-variable', 'class'], 'userName'),
        ],
      },
      {
        title: 'Tipos de datos',
        emoji: '🔤',
        exercises: [
          mc('¿De qué tipo es "hola"?', ['string', 'number', 'boolean', 'null'], 'string'),
          mc('¿Qué devuelve?', ['"boolean"', '"string"', '"number"', '"true"'], '"boolean"', { display: 'typeof true', code: true }),
          ord('Ordena: guarda el texto hola en la variable saludo', 'JavaScript', ['let', 'saludo', '=', '"hola"'], ['hola', 'true', '=='], { code: true }),
          voz('✅', 'Tipo de dato que solo puede ser verdadero o falso', ['boolean', 'bool', 'booleans'], 'boolean'),
          mc('¿Qué resultado da en JavaScript?', ['"22"', '4', 'NaN', 'Error'], '"22"', { display: '"2" + 2', code: true }),
        ],
      },
      {
        title: 'Condicionales',
        emoji: '🔀',
        exercises: [
          mc('¿Qué imprime este código?', ['adulto', 'menor', 'nada', 'error'], 'adulto', {
            display: 'const edad = 20;\nif (edad >= 18) {\n  console.log("adulto");\n} else {\n  console.log("menor");\n}',
            code: true,
          }),
          mc('¿Qué operador significa «Y lógico» en JavaScript?', ['&&', '||', '!', '=='], '&&'),
          ord('Ordena: «si x es mayor que 10»', 'JavaScript', 'if ( x > 10 ) {', ['else', '<', '}'], { code: true }),
          voz('🔀', 'Palabra clave para «si no» en una condición', ['else'], 'else'),
          mc('¿Qué es === en JavaScript?', ['Igualdad estricta (valor y tipo)', 'Asignación', 'Igualdad que convierte tipos', 'Desigualdad'], 'Igualdad estricta (valor y tipo)'),
        ],
      },
      {
        title: 'Bucles',
        emoji: '🔁',
        exercises: [
          mc('¿Cuántas veces se ejecuta console.log?', ['3', '2', '4', 'Infinitas'], '3', {
            display: 'for (let i = 0; i < 3; i++) {\n  console.log(i);\n}',
            code: true,
          }),
          mc('¿Qué bucle se repite mientras una condición sea verdadera?', ['while', 'if', 'switch', 'return'], 'while'),
          ord('Ordena: un bucle que se repite 5 veces', 'Python', ['for', 'i', 'in', 'range(5):'], ['while', 'of', 'do'], { code: true }),
          voz('🔁', 'Estructura que repite un bloque de código', ['loop', 'a loop', 'loops'], 'loop'),
          mc('¿Qué palabra sale de un bucle inmediatamente?', ['break', 'continue', 'stop', 'exit'], 'break'),
        ],
      },
    ]),
    codeBeginner2,
    ...codeStage1Beginner,
    ...codeMore1Beginner,
    unit('code', 'intermediate', 'Construyendo programas', 'Funciones, arrays, objetos y depuración', [
      {
        title: 'Funciones',
        emoji: '🧩',
        exercises: [
          mc('¿Qué devuelve sumar(2, 3)?', ['5', '23', 'undefined', 'a + b'], '5', {
            display: 'function sumar(a, b) {\n  return a + b;\n}',
            code: true,
          }),
          mc('Los valores que recibe una función se llaman…', ['Parámetros', 'Bucles', 'Objetos', 'Comentarios'], 'Parámetros'),
          ord('Ordena: función flecha que duplica un número', 'JavaScript', 'const doble = (n) => n * 2', ['function', 'return', '+'], { code: true }),
          voz('🧩', 'Bloque de código reutilizable con nombre', ['function', 'a function', 'functions'], 'function'),
          mc('¿Qué devuelve una función de JavaScript sin return?', ['undefined', 'null', '0', 'false'], 'undefined'),
        ],
      },
      {
        title: 'Arrays',
        emoji: '📚',
        exercises: [
          mc('¿Qué imprime?', ['🍌', '🍎', '🍇', 'undefined'], '🍌', {
            display: 'const frutas = ["🍎", "🍌", "🍇"];\nconsole.log(frutas[1]);',
            code: true,
          }),
          mc('¿Qué método añade un elemento al final de un array?', ['push()', 'pop()', 'shift()', 'slice()'], 'push()'),
          ord('Ordena: quédate solo con los números positivos', 'JavaScript', ['nums.filter(', 'n', '=>', 'n', '>', '0', ')'], ['map(', '<', '+'], { code: true }),
          voz('📚', 'Lista ordenada de elementos', ['array', 'an array', 'arrays'], 'array'),
          mc('¿Qué índice tiene el primer elemento de un array?', ['0', '1', '-1', 'Depende'], '0'),
        ],
      },
      {
        title: 'Objetos',
        emoji: '🗂️',
        exercises: [
          mc('¿Cómo accedes al nombre?', ['user.nombre', 'user[nombre]', 'user->nombre', 'nombre.user'], 'user.nombre', {
            display: 'const user = { nombre: "Ana", edad: 30 };',
            code: true,
          }),
          mc('Un par «clave: valor» dentro de un objeto se llama…', ['Propiedad', 'Índice', 'Bucle', 'Argumento'], 'Propiedad'),
          ord('Ordena: un objeto con la propiedad edad', 'JavaScript', 'const p = { edad: 30 }', ['[', ']', '=>'], { code: true }),
          voz('🔑', 'Formato de texto con { } para intercambiar datos (siglas)', ['json', 'jason', 'j son'], 'JSON (se pronuncia «yei-son»)'),
          mc('¿Qué devuelve?', ['["a", "b"]', '[1, 2]', '2', '{a, b}'], '["a", "b"]', { display: 'Object.keys({ a: 1, b: 2 })', code: true }),
        ],
      },
      {
        title: 'Depuración',
        emoji: '🐛',
        exercises: [
          mc('¿Qué error tiene este código?', ['Reasigna una constante', 'Falta un punto y coma', 'Variable no definida', 'Ninguno'], 'Reasigna una constante', {
            display: 'const total = 10;\ntotal = 20;',
            code: true,
          }),
          mc('¿Para qué sirve console.log()?', ['Mostrar valores en la consola', 'Borrar errores', 'Guardar archivos', 'Compilar el código'], 'Mostrar valores en la consola'),
          ord('Ordena: captura un error', 'JavaScript', 'try { ... } catch ( e ) { ... }', ['if', 'throw', 'else'], { code: true }),
          voz('🐛', 'Un error en el código', ['bug', 'a bug', 'bugs'], 'bug'),
          mc('Un «breakpoint» sirve para…', ['Pausar la ejecución en una línea', 'Romper el programa', 'Terminar un bucle', 'Borrar código'], 'Pausar la ejecución en una línea'),
        ],
      },
    ]),
    codeIntermediate2,
    ...codeStage1Intermediate,
    ...codeMore1Intermediate,
    unit('code', 'advanced', 'Nivel profesional', 'Asincronía, Big-O, recursión y Git', [
      {
        title: 'Asincronía',
        emoji: '⏳',
        exercises: [
          mc('¿En qué orden se imprime?', ['A, C, B', 'A, B, C', 'B, A, C', 'C, A, B'], 'A, C, B', {
            display: 'console.log("A");\nsetTimeout(() => console.log("B"), 0);\nconsole.log("C");',
            code: true,
          }),
          mc('Dentro de una función async, ¿qué palabra espera a una Promise?', ['await', 'async', 'then', 'yield'], 'await'),
          ord('Ordena: pide datos a una API', 'JavaScript', ['const', 'res', '=', 'await', 'fetch(url)'], ['async', 'then', '=>'], { code: true }),
          voz('🤝', 'Objeto que representa un valor que llegará en el futuro', ['promise', 'a promise', 'promises'], 'Promise'),
          mc('Promise.all([...]) …', ['Espera a que todas se resuelvan', 'Devuelve la primera que termine', 'Cancela todas', 'Las ejecuta en serie'], 'Espera a que todas se resuelvan'),
        ],
      },
      {
        title: 'Complejidad Big-O',
        emoji: '📈',
        exercises: [
          mc('Buscar elemento por elemento en un array desordenado es…', ['O(n)', 'O(1)', 'O(log n)', 'O(n²)'], 'O(n)'),
          mc('¿Qué complejidad tiene la búsqueda binaria?', ['O(log n)', 'O(n)', 'O(1)', 'O(n log n)'], 'O(log n)'),
          ord('Ordena de más rápida a más lenta', 'Complejidades', ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], ['O(2ⁿ)'], { code: true }),
          voz('📈', 'Notación para medir la eficiencia de un algoritmo', ['big o', 'big o notation', 'bigo', 'big-o'], 'Big O'),
          mc('Dos bucles anidados sobre n elementos suelen ser…', ['O(n²)', 'O(n)', 'O(2n)', 'O(log n)'], 'O(n²)'),
        ],
      },
      {
        title: 'Recursión',
        emoji: '🪆',
        exercises: [
          mc('¿Qué devuelve f(3)?', ['6', '3', '9', '1'], '6', {
            display: 'function f(n) {\n  if (n === 0) return 1;\n  return n * f(n - 1);\n}',
            code: true,
          }),
          mc('La condición que detiene la recursión se llama…', ['Caso base', 'Caso límite', 'Bucle base', 'Return final'], 'Caso base'),
          ord('Ordena el caso base de Fibonacci', 'JavaScript', 'if ( n <= 1 ) return n', ['while', 'else', '>='], { code: true }),
          voz('🪆', 'Técnica en la que una función se llama a sí misma', ['recursion', 'recursive', 'recursive function'], 'recursion'),
          mc('Sin caso base, una recursión provoca…', ['Stack overflow', 'Un bucle for', 'Un valor null', 'Nada'], 'Stack overflow'),
        ],
      },
      {
        title: 'Git y buenas prácticas',
        emoji: '🌿',
        exercises: [
          mc('¿Qué comando guarda cambios en el historial local?', ['git commit', 'git push', 'git clone', 'git status'], 'git commit'),
          mc('¿Qué es una rama (branch)?', ['Una línea de desarrollo independiente', 'Una copia en la nube', 'Un archivo de configuración', 'Un error de fusión'], 'Una línea de desarrollo independiente'),
          ord('Ordena: crea una rama nueva y cámbiate a ella', 'Terminal', 'git switch -c feature', ['commit', 'push', 'merge'], { code: true }),
          voz('🌿', 'Unir los cambios de una rama con otra', ['merge', 'git merge', 'merging'], 'merge'),
          mc('El principio DRY significa…', ["Don't Repeat Yourself", 'Do Repeat Yourself', 'Debug Run Yield', 'Data Ready Yet'], "Don't Repeat Yourself"),
        ],
      },
    ]),
    ...byLevel(codeStage2, false),
    ...byLevel(codeMore2, false),
    ...byLevel(codeStage2, true),
    ...byLevel(codeMore2, true),
    ...codeStage3,
  ]
