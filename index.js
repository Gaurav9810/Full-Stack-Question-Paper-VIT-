const express = require('express');
const app = express();

// Use a port provided by the environment (for hosting) or 3000 for local development
const port = process.env.PORT || 3000;

// Middleware to parse incoming JSON request bodies
app.use(express.json());

// Define the POST endpoint at the /bfhl route
app.post('/bfhl', (req, res) => {
    try {
        // --- 1. Personal Data (IMPORTANT: Fill this with your details) ---
        const full_name = "Piyush Goyal"; // 👈 Replace with your full name
        const dob = "29082003";           // 👈 Replace with your date of birth in DDMMYYYY format
        const email = "piyush.goyal.vit@gmail.com";     // 👈 Replace with your email
        const roll_number = "21BCE10899";     // 👈 Replace with your roll number

        // --- 2. Input Validation ---
        // Destructure the 'data' array from the request body
        const { data } = req.body;

        // Check if 'data' exists and is an array
        if (!data || !Array.isArray(data)) {
            // If validation fails, send a 400 Bad Request response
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

        // Loop through each item in the input 'data' array
        data.forEach(item => {
            // Check if the item is a number string (e.g., "1", "334")
            if (!isNaN(item)) {
                const num = parseInt(item);
                sum += num; // Add to sum
                // Add the original string to the appropriate array
                if (num % 2 === 0) {
                    even_numbers.push(item);
                } else {
                    odd_numbers.push(item);
                }
            } 
            // Check if the item is purely an alphabet string (e.g., "a", "ABCD")
            else if (/^[a-zA-Z]+$/.test(item)) {
                alphabets.push(item.toUpperCase()); // Add to alphabets array in uppercase
                // Add each character to a separate list for the concatenation logic
                for (const char of item) {
                    alphabet_chars_for_concat.push(char);
                }
            } 
            // If it's neither a number nor an alphabet, it's a special character
            else {
                special_characters.push(item);
            }
        });

        // --- 4. Process the 'concat_string' ---
        alphabet_chars_for_concat.reverse(); // Reverse the character array
        // Map through the reversed array to apply alternating capitalization
        const processed_chars = alphabet_chars_for_concat.map((char, index) => {
            return index % 2 === 0 ? char.toUpperCase() : char.toLowerCase();
        });
        const concat_string = processed_chars.join(''); // Join characters into a single string

        // --- 5. Construct the Final Response ---
        // Create the user_id in the format: full_name_ddmmyyyy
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
            sum: String(sum), // Return sum as a string
            concat_string: concat_string
        };

        // Send the successful response with a 200 OK status code
        res.status(200).json(response);

    } catch (error) {
        // Gracefully handle any unexpected server errors
        res.status(500).json({
            is_success: false,
            user_id: "server_error",
            message: `An unexpected error occurred: ${error.message}`
        });
    }
});

// Start the server and listen for incoming requests on the specified port
app.listen(port, () => {
    console.log(`✅ Server is up and running at http://localhost:${port}`);
});
