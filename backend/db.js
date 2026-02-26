const mysql = require('mysql2/promise');

const create_connection = mysql.createPool({
    host:'localhost',
    user:'root',
    database: 'stationery',
    password:'@Edward2041',
    port:3306
    
})

module.exports = create_connection;