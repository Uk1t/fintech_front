
module.exports = {
  apps: [
    {
      name: "fintech", // Имя процесса
      script: "npm",       // Команда для запуска
      args: "start",       // Аргументы для команды
      env: {
        NODE_ENV: "production", // Указываем production окружение
        PORT: 3001,             // Указываем порт 3001
      },
    },
  ],
};

