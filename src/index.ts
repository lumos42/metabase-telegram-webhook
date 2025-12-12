import express, { Request, Response } from 'express';
import TelegramBot from 'node-telegram-bot-api';
import dotenv from 'dotenv';
import { MetabaseWebhookPayload } from './types';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const TELEGRAM_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const DEFAULT_CHAT_ID = process.env.TELEGRAM_CHAT_ID;

if (!TELEGRAM_TOKEN) {
  console.error('TELEGRAM_BOT_TOKEN is not defined in environment variables.');
  process.exit(1);
}

const bot = new TelegramBot(TELEGRAM_TOKEN, { polling: false });

app.use(express.json({ limit: '50mb' })); // Increased limit for base64 images

app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

app.post('/webhook/metabase', async (req: Request, res: Response) => {
  const payload: MetabaseWebhookPayload = req.body;
  const chatId = req.query.chat_id as string || DEFAULT_CHAT_ID;

  if (!chatId) {
    console.error('No chat_id provided (query param or env var).');
    res.status(400).send('Missing chat_id configuration.');
    return;
  }

  console.log(`Received alert for question: ${payload.data?.question_name}`);

  try {
    const { question_name, question_url, visualization } = payload.data || {};
    const { alert_creator_name } = payload;
    
    let caption = `🚨 **Metabase Alert**\n\n`;
    caption += `**Question:** [${question_name}](${question_url})\n`;
    caption += `**Creator:** ${alert_creator_name || 'Unknown'}\n`;
    caption += `**Time:** ${new Date(payload.sent_at).toLocaleString()}`;

    // Handle Visualization (Image)
    if (visualization && visualization.startsWith('data:image/png;base64,')) {
      const base64Data = visualization.replace(/^data:image\/png;base64,/, "");
      const imageBuffer = Buffer.from(base64Data, 'base64');
      
      await bot.sendPhoto(chatId, imageBuffer, {
        caption: caption,
        parse_mode: 'Markdown'
      });
    } else {
      // Fallback if no image
      await bot.sendMessage(chatId, caption, { parse_mode: 'Markdown' });
    }

    res.status(200).send('Alert processed');
  } catch (error) {
    console.error('Error processing webhook:', error);
    res.status(500).send('Internal Server Error');
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Webhook URL: http://localhost:${PORT}/webhook/metabase`);
});

