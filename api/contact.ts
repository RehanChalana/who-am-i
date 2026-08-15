import type { VercelRequest, VercelResponse } from "@vercel/node";

export default async function handler(req: VercelRequest, res: VercelResponse) {
    if (req.method !== "POST") {
        return res.status(405).json({ error: "Method not allowed" });
    }

    const { name, email, message } = req.body ?? {};

    if (!name || !email || !message) {
        return res.status(400).json({ error: "Missing required fields" });
    }

    const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
    if (!webhookUrl) {
        return res.status(500).json({ error: "Webhook not configured" });
    }

    const payload = {
        embeds: [
            {
                title: "📬 New Contact Message",
                color: 0x16a34a, // green-600
                fields: [
                    { name: "Name", value: String(name), inline: true },
                    { name: "Email", value: String(email), inline: true },
                    { name: "Message", value: String(message) },
                ],
                timestamp: new Date().toISOString(),
            },
        ],
    };

    const discordRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });

    // Discord returns 429 when rate limited — pass the retry-after back to the client
    if (discordRes.status === 429) {
        const retryAfter = discordRes.headers.get("retry-after") ?? "a few seconds";
        return res.status(429).json({ error: `Rate limited. Try again in ${retryAfter}s.` });
    }

    if (!discordRes.ok) {
        return res.status(502).json({ error: "Failed to send message. Please try again." });
    }

    return res.status(200).json({ ok: true });
}
