const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('api_fullstack', 'root', 'alunolab', {
    host: '127.0.0.1', // Força o IP para evitar erro de tradução do localhost
    dialect: 'mysql',
    port: 3303,
    logging: false // Deixa o console mais limpo para vermos os erros reais
});

module.exports = sequelize;