// Импорт базовых правил ESLint для JavaScript
import js from '@eslint/js'

// Импорт глобальных переменных (например: window, document и т.д.)
import globals from 'globals'

// Плагин для проверки корректности использования React Hooks
import reactHooks from 'eslint-plugin-react-hooks'

// Плагин для автоматического обновления React-компонентов при Vite (Fast Refresh)
import reactRefresh from 'eslint-plugin-react-refresh'

// Функции для создания конфигурации ESLint в новом формате "flat config"
import { defineConfig, globalIgnores } from 'eslint/config'

// Экспорт конфигурации ESLint в виде массива правил
export default defineConfig([
  // Игнорирование файлов и директорий глобально (не анализировать папку dist)
  globalIgnores(['dist']),

  {
    // Указывает ESLint, какие файлы анализировать: все .js и .jsx файлы
    files: ['**/*.{js,jsx}'],

    // Подключаем готовые наборы правил
    extends: [
      js.configs.recommended,             // Стандартные рекомендованные правила ESLint для JS
      reactHooks.configs.flat.recommended, // Рекомендованные правила для React Hooks (useEffect deps и т.д.)
      reactRefresh.configs.vite,          // Правила для корректной работы React Fast Refresh в Vite
    ],

    // Настройки языка и среды, где будет выполняться код
    languageOptions: {
      ecmaVersion: 2020,                  // Указываем версию ECMAScript
      globals: globals.browser,           // Определяем глобальные переменные для браузера (window, etc.)
      parserOptions: {
        ecmaVersion: 'latest',            // Использовать самый современный синтаксис JS
        ecmaFeatures: { jsx: true },      // Включаем поддержку JSX (для React)
        sourceType: 'module',             // Использовать ES-модули (import/export)
      },
    },

    // Пользовательские правила ESLint
    rules: {
      // Запрещает неиспользуемые переменные, но разрешает те, что начинаются с заглавной буквы или _
      // Это полезно, например, для React-компонентов (имена с большой буквы)
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
    },
  },
])
