
const argon2 = require("argon2");
const generateUUID = require("../../../utility/uuid");
const { registerCustomerModel } = require("./auth.model");
const sendEmail = require("../../../utility/sendEmail");

const jwt = require("jsonwebtoken");
const { loginCustomerModel } = require("./auth.model");

const registerCustomer = async (req, res, next) => {
    try {
        const customer_id = generateUUID();
        const hashPassword = await argon2.hash(req.body.password);
        const data = [
            customer_id,
            req.body.customer_name,
            req.body.email,
            req.body.mobile_number,
            hashPassword
        ];

        registerCustomerModel(data, (err, result) => {
            if (err) return next(err);
            sendEmail(req.body.email, "Welcome to TransportHub",
                `
                    <h2>Welcome to TransportHub!</h2>
                      <p>Hello ${req.body.customer_name},</p>
                      <p>Your account has been successfully created.</p>
                      <p>Thank you for joining TransportHub.</p>
               `
            ).catch((error) => {
                console.log("Customer welcome email failed:", error.message);
            });

            return res.status(201).json({
                success: true,
                message: "Registration successful",
                data: { customer_id, ...result }
            });
        });
    } catch (err) {
        return next(err);
    }
};


const loginCustomer = async (req, res, next) => {
    const { email, password } = req.body;

    try {
        loginCustomerModel(email, async (err, data) => {
            if (err) return next(err);

            if (!data || data.length === 0) {
                return res.status(401).json({ success: false, message: "Invalid email or password" });
            }

            const passwordMatches = await argon2.verify(data[0].password, password);

            if (!passwordMatches) {
                return res.status(401).json({ success: false, message: "Invalid email or password" });
            }

            const { customer_id, role, account_status } = data[0];

            if (account_status !== "ACTIVE") {
                return res.status(403).json({ success: false, message: "Your account is not active" });
            }

            const token = jwt.sign({ customer_id, role, account_status }, process.env.JWT_SECRET, { expiresIn: "1d" });

            res.cookie("customerToken", token, {
                httpOnly: true,
                secure: false,
                sameSite: "lax",
                path: "/",
                maxAge: 24 * 60 * 60 * 1000
            });

            return res.status(200).json({
                success: true,
                message: "Login successful",
                data: { customer_id, customer_name: data[0].customer_name, email, role }
            });
        });
    } catch (err) {
        return next(err);
    }
};

module.exports = { registerCustomer, loginCustomer };

