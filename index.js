const express = require('express');
const cors = require('cors'); // 👈 1. IMPORT THE CORS PACKAGE
const app = express();

// Use a port provided by the environment (for hosting) or 3000 for local development
const port = process.env.PORT || 3000;

// --- MIDDLEWARE ---
app.use(cors()); // 👈 2. ENABLE CORS FOR ALL ROUTES
app.use(express.json()); // Middleware to parse incoming JSON request bodies

// Define the POST endpoint at the /bfhl route
app.post('/bfhl', (req, res) => {
    try {
        // --- 1. Personal Data (IMPORTANT: Fill this with your details) ---
        const full_name = "Piyush Goyal"; // 👈 Replace with your full name
        const dob = "29082003";           // 👈 Replace with your date of birth in DDMMYYYY format
        const email = "piyush.goyal.vit@gmail.com";     // 👈 Replace with your email
        const roll_number = "21BCE10899";     // 👈 Replace with your roll number

        // --- 2. Input Validation ---
        const { data } = req.body;
        if (!data || !Array.isArray(data)) {
            return res.status(400).json({
                is_success: false,
                user_id: "invalid_request",
                message: "The 'data' field is required and must be an array."
            });
        }

        // --- 3. Data Processing ---
        const odd_numbers = [];
        const even_numbers = [];
        const alphabets = [];
        const special_characters = [];
        let sum = 0;
        const alphabet_chars_for_concat = [];

        data.forEach(item => {
            if (!isNaN(item)) {
                const num = parseInt(item);
                sum += num;
                if (num % 2 === 0) {
                    even_numbers.push(item);
                } else {
                    odd_numbers.push(item);
                }
            }
            else if (/^[a-zA-Z]+$/.test(item)) {
                alphabets.push(item.toUpperCase());
                for (const char of item) {
                    alphabet_chars_for_concat.push(char);
                }
            }
            else {
                special_characters.push(item);
            }
        });

        // --- 4. Process the 'concat_string' ---
        alphabet_chars_for_concat.reverse();
        const processed_chars = alphabet_chars_for_concat.map((char, index) => {
            return index % 2 === 0 ? char.toUpperCase() : char.toLowerCase();
        });
        const concat_string = processed_chars.join('');

        // --- 5. Construct the Final Response ---
        const user_id = `${full_name.toLowerCase().replace(/ /g, '_')}_${dob}`;
        const response = {
            is_success: true,
            user_id: user_id,
            email: email,
            roll_number: roll_number,
            odd_numbers: odd_numbers,
            even_numbers: even_numbers,
            alphabets: alphabets,
            special_characters: special_characters,
            sum: String(sum),
            concat_string: concat_string
        };

        res.status(200).json(response);

    } catch (error) {
        res.status(500).json({
            is_success: false,
            user_id: "server_error",
            message: `An unexpected error occurred: ${error.message}`
        });
    }
});

// Start the server
app.listen(port, () => {
    console.log(`✅ Server is up and running at http://localhost:${port}`);
});