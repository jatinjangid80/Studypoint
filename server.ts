import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client
const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey
  ? new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    })
  : null;

// Health Check API
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "StudyPilot Multi-PG SaaS API", geminiAvailable: !!ai });
});

// 1. AI Revenue & Business Forecast
app.post("/api/ai/forecast", async (req, res) => {
  try {
    const { propertyName, currentRevenue, occupancyRate, city } = req.body;
    
    if (!ai) {
      return res.json({
        summary: `Projected growth of +12.5% in ${city || 'Bengaluru'} based on standard seasonal tech park admissions.`,
        projectedRevenue: Math.round((currentRevenue || 600000) * 1.125),
        projectedOccupancy: Math.min(100, (occupancyRate || 90) + 4),
        recommendation: "Consider a 4% rent adjustment for new single-occupancy bed admissions.",
      });
    }

    const prompt = `You are an expert Indian Commercial Real Estate & Co-living SaaS Financial Analyst.
Analyze the following PG Property:
Property: ${propertyName || 'StudyPilot PG'}
City: ${city || 'Bengaluru'}
Current Monthly Revenue: ₹${currentRevenue || 650000}
Current Occupancy Rate: ${occupancyRate || 92}%

Provide a concise 3-sentence revenue & occupancy forecast for the next quarter, including a projected revenue figure, target occupancy %, and 1 high-impact pricing strategy recommendation.
Format output as clear JSON with keys: "summary", "projectedRevenue", "projectedOccupancy", "recommendation".`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const result = JSON.parse(response.text || "{}");
    res.json(result);
  } catch (error: any) {
    console.error("AI Forecast Error:", error);
    res.status(500).json({ error: error.message || "Failed to generate AI forecast" });
  }
});

// 2. AI Expense Optimization & Anomaly Detection
app.post("/api/ai/expense-insights", async (req, res) => {
  try {
    const { expenses } = req.body;

    if (!ai) {
      return res.json({
        topAnomaly: "Electricity bill is 16% above Koramangala industry benchmark.",
        potentialMonthlySavings: "₹28,500",
        actionableSteps: [
          "Install smart timer sockets for terrace water heaters.",
          "Switch high-consumption corridor lighting to motion-sensor LEDs.",
          "Audit AC thermostat limits in double-occupancy rooms.",
        ],
      });
    }

    const prompt = `Analyze these PG monthly expenses and identify anomalies or cost-reduction opportunities:
${JSON.stringify(expenses || [])}

Return a concise JSON object with:
"topAnomaly": string summary of biggest inefficiency,
"potentialMonthlySavings": string estimated savings (e.g. "₹25,000"),
"actionableSteps": array of 3 bullet points.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    console.error("AI Expense Insights Error:", error);
    res.status(500).json({ error: error.message || "Failed to generate AI expense insights" });
  }
});

// 3. AI Smart Rent Reminder Composer
app.post("/api/ai/smart-reminder", async (req, res) => {
  try {
    const { residentName, amountDue, dueMonth, daysOverdue, tone } = req.body;

    if (!ai) {
      return res.json({
        message: `Hi ${residentName || 'Resident'}, hope you are doing well! This is a gentle reminder regarding your PG rent of ₹${amountDue || 14000} for ${dueMonth || 'this month'}. Please click the UPI link to settle: https://pay.staypilot.in/res-1. Thank you!`,
      });
    }

    const prompt = `Draft a polite, professional, and empathetic WhatsApp rent payment reminder message for an Indian PG resident.
Resident Name: ${residentName || 'Resident'}
Amount Due: ₹${amountDue || 14000}
Month: ${dueMonth || 'August 2026'}
Days Overdue: ${daysOverdue || 3}
Tone preference: ${tone || 'polite & firm'}

Include a placeholder UPI payment link and keep it under 60 words.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
    });

    res.json({ message: response.text?.trim() });
  } catch (error: any) {
    console.error("AI Smart Reminder Error:", error);
    res.status(500).json({ error: error.message || "Failed to generate reminder" });
  }
});

// 4. AI Business Copilot / Chatbot Assistant
app.post("/api/ai/assistant", async (req, res) => {
  try {
    const { userQuery, context } = req.body;

    if (!ai) {
      return res.json({
        reply: `StudyPilot Copilot: Based on your ${context?.propertyName || 'properties'}, your average occupancy across all 4 properties is 90% with total monthly revenue of ₹25.55 Lakhs. Let me know if you want me to generate an invoice, record an expense, or check rent overdue status!`,
      });
    }

    const prompt = `You are StudyPilot AI, the intelligent SaaS co-pilot for PG property owners and managers in India.
Current business metrics context:
Properties: 4 total (Koramangala, Cyber City Gurugram, Bandra Mumbai, Viman Nagar Pune)
Occupancy: 90% overall
Monthly Revenue: ₹25,55,000
Monthly Profit: ₹15,65,000
Pending Rent Overdue: ₹1,56,000

User Query: "${userQuery}"

Provide a concise, highly professional, direct, and helpful response formatted with clean markdown bullet points or short paragraphs.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
    });

    res.json({ reply: response.text?.trim() });
  } catch (error: any) {
    console.error("AI Assistant Error:", error);
    res.status(500).json({ error: error.message || "Failed to process AI assistant query" });
  }
});

// Vite Middleware & Production Static Serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`StudyPilot Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
