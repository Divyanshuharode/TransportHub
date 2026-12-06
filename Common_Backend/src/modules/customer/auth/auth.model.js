
const connection = require("../../../config/db.config");

const registerCustomerModel = (data, cbfn) => {
    const query = `INSERT INTO customers (customer_id, customer_name, email, mobile_number, password) VALUES (?, ?, ?, ?, ?)`;
    connection.query(query, data, cbfn);
};

const loginCustomerModel = (email, cbfn) => {
    const query = "SELECT * FROM customers WHERE email = ?";
    connection.query(query, [email], cbfn);
};

module.exports = { registerCustomerModel, loginCustomerModel };
