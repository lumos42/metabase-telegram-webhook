# Metabase to Telegram Webhook Bot

This application receives webhook alerts from Metabase and forwards them to a Telegram chat.

## Setup

1.  **Install Dependencies:**
    ```bash
    npm install
    ```

2.  **Environment Variables:**
    Create a `.env` file in the root directory with the following content:
    ```env
    TELEGRAM_BOT_TOKEN=your_telegram_bot_token
    TELEGRAM_CHAT_ID=your_default_chat_id
    PORT=3000
    ```

3.  **Build and Run:**
    ```bash
    npm run build
    npm start
    ```
    Or for development:
    ```bash
    npm run dev
    ```

## Metabase Configuration

1.  Go to Metabase Admin Settings > Notification channels > Webhooks for alerts.
2.  Add a new webhook.
3.  Set the URL to your deployed service URL (e.g., `https://your-domain.com/webhook/metabase`).
    - You can optionally append `?chat_id=TARGET_CHAT_ID` to the URL to override the default chat ID.
4.  Create an alert on a question and select the webhook as the destination.

## Features

- Receives JSON payload from Metabase.
- Decodes the base64 visualization image.
- Sends the image with a caption containing the question name, creator, and link to Telegram.
- Supports `chat_id` override via query parameter.

