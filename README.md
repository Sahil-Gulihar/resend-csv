# Resend Email Wrapper

A simple Node.js wrapper to send bulk emails using the [Resend](https://resend.com) API, a custom domain, and a CSV file.

## Setup

1. **Install Dependencies:** (Already done if you ran the initial setup)
   ```bash
   npm install
   ```

2. **Configure Environment Variables:**
   Copy the example environment file:
   ```bash
   cp .env.example .env
   ```
   Then open `.env` and fill in your details:
   - `RESEND_API_KEY`: Your API key from the Resend dashboard.
   - `FROM_EMAIL`: The sender email address using your custom domain (e.g., `sahil@yourdomain.com`). Make sure this domain is verified in your Resend account.

3. **Prepare Your Data:**
   Edit the `sample.csv` file (or create a new one) with your recipients. The column headers (like `email`, `name`, `company`) will be used as variables in your template.

4. **Customize the Template:**
   Open `template.js`. You can modify the `getEmailContent` function to change the email subject and HTML body. The function receives a `data` object representing a single row from your CSV.

## Usage

Run the script using Node.js:

```bash
node index.js
```

By default, it reads from `./sample.csv`. If you want to use a different CSV file, pass the file path as an argument:

```bash
node index.js path/to/your/custom.csv
```

## Note on Rate Limits
A small delay (500ms) has been added between each email sent to help prevent hitting API rate limits. You can adjust `BATCH_DELAY_MS` in `index.js` if needed.
