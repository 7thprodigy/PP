import express from 'express';
import path from 'path';
import { GoogleGenAI } from '@google/genai';
import { initialProducts } from './src/data/products';
import { Product, Order, MassAlert } from './src/types';

async function startServer() {
  const app = express();
  const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

  app.use(express.json());

  // Memory Stores for Products, Orders, and Mass Alerts
  let productsStore: Product[] = [...initialProducts];
  let ordersStore: Order[] = [
    {
      id: 'ORD-9821',
      createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
      customerName: 'Sarah Jenkins',
      customerEmail: 'sarah.j@example.com',
      items: [
        {
          productId: 'prod-smart-tag',
          productName: 'CanisCore Smart Tag & Radar Collar',
          quantity: 1,
          pricePaid: 129.99
        }
      ],
      currency: 'USD',
      totalAmount: 129.99,
      status: 'pending',
      shippingAddress: '742 Evergreen Terrace, Springfield, OR'
    },
    {
      id: 'ORD-7712',
      createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
      customerName: 'Dmitry Ivanov',
      customerEmail: 'dmitry@example.ru',
      items: [
        {
          productId: 'prod-titanium-leash',
          productName: 'Титановый Тактический Поводок',
          quantity: 1,
          pricePaid: 7200
        }
      ],
      currency: 'RUB',
      totalAmount: 7200,
      status: 'shipped',
      trackingNumber: 'RU984120491CN',
      shippingAddress: 'Nevsky Prospekt 45, St. Petersburg, RU'
    }
  ];

  let massAlertsStore: MassAlert[] = [
    {
      id: 'alert-1',
      timestamp: new Date(Date.now() - 3600000 * 2).toISOString(),
      title: {
        en: 'Regional Severe Heat Advisory Alert',
        ru: 'Региональное предупреждение о сильной жаре',
        es: 'Alerta Regional por Calor Extremo'
      },
      message: {
        en: '100+ paired collars in NYC metropolitan area report elevated resting heart rates (>120 BPM). Keep dogs hydrated and in shade.',
        ru: '100+ ошейников в районе регистрируют повышенный пульс (>120 уд/мин). Обеспечьте собак водой и тенью.',
        es: 'Más de 100 collares registran frecuencia cardíaca elevada (>120 LPM). Mantenga a los perros hidratados y en la sombra.'
      },
      affectedRegion: 'New York Metro Area',
      elevatedDogCount: 114,
      severity: 'warning'
    }
  ];

  // Lazy Gemini AI Client initialization
  function getGeminiClient(): GoogleGenAI {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable is missing.');
    }
    return new GoogleGenAI({ apiKey });
  }

  // --- API ROUTES ---

  // Healthcheck
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // Products CRUD
  app.get('/api/products', (req, res) => {
    res.json(productsStore);
  });

  app.post('/api/products', (req, res) => {
    const newProd: Product = {
      ...req.body,
      id: `prod-${Date.now()}`
    };
    productsStore.unshift(newProd);
    res.status(201).json(newProd);
  });

  app.put('/api/products/:id', (req, res) => {
    const { id } = req.params;
    const index = productsStore.findIndex((p) => p.id === id);
    if (index !== -1) {
      productsStore[index] = { ...productsStore[index], ...req.body };
      res.json(productsStore[index]);
    } else {
      res.status(404).json({ error: 'Product not found' });
    }
  });

  app.delete('/api/products/:id', (req, res) => {
    const { id } = req.params;
    productsStore = productsStore.filter((p) => p.id !== id);
    res.json({ success: true, id });
  });

  // Orders CRUD
  app.get('/api/orders', (req, res) => {
    res.json(ordersStore);
  });

  app.post('/api/orders', (req, res) => {
    const newOrder: Order = {
      ...req.body,
      id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
      status: 'pending'
    };
    ordersStore.unshift(newOrder);
    res.status(201).json(newOrder);
  });

  app.put('/api/orders/:id/status', (req, res) => {
    const { id } = req.params;
    const { status, trackingNumber } = req.body;
    const order = ordersStore.find((o) => o.id === id);
    if (order) {
      order.status = status;
      if (trackingNumber) order.trackingNumber = trackingNumber;
      res.json(order);
    } else {
      res.status(404).json({ error: 'Order not found' });
    }
  });

  // Mass Health Alerts
  app.get('/api/alerts', (req, res) => {
    res.json(massAlertsStore);
  });

  app.post('/api/alerts/broadcast', (req, res) => {
    const { title, message, region, elevatedCount, severity } = req.body;
    const newAlert: MassAlert = {
      id: `alert-${Date.now()}`,
      timestamp: new Date().toISOString(),
      title: title || {
        en: 'Regional Dog Health Advisory',
        ru: 'Региональное предупреждение',
        es: 'Aviso de Salud Canina Regional'
      },
      message: message || {
        en: 'Elevated stress levels detected across regional collars.',
        ru: 'Обнаружен повышенный уровень стресса у собак в регионе.',
        es: 'Nivel elevado de estrés detectado en collares de la región.'
      },
      affectedRegion: region || 'Global Network',
      elevatedDogCount: elevatedCount || 100,
      severity: severity || 'warning'
    };
    massAlertsStore.unshift(newAlert);
    res.status(201).json(newAlert);
  });

  // --- GEMINI AI EMERGENCY TRIAGE ENDPOINT ---
  app.post('/api/ai/emergency-protocol', async (req, res) => {
    try {
      const { dogName, breed, age, weight, heartRate, hrv, respRate, bodyTemp, stressIndex, notes } = req.body;

      if (!process.env.GEMINI_API_KEY) {
        return res.json({
          urgencyLevel: (heartRate && heartRate > 110) || (bodyTemp && bodyTemp > 39.5) ? 'HIGH' : 'MODERATE',
          title: 'Elevated HR & Thermal Warning Protocol',
          assessment: `Telemetry shows ${dogName || 'dog'}'s heart rate is ${heartRate || 105} BPM with a body temperature of ${bodyTemp || 39.1}°C. Active cooling and rest recommended.`,
          immediateActions: [
            'Move dog into a cool, shaded area immediately.',
            'Offer fresh, cool water in small sips.',
            'Apply damp, cool towels to paw pads, groin, and neck.'
          ],
          redFlagsToWatch: ['Dark red or pale gums', 'Unsteadiness or lethargy', 'Rapid shallow breathing'],
          vetNote: `Distress alert for ${dogName || 'Canine'} (${breed || 'Dog'}), HR: ${heartRate || 105} BPM, Temp: ${bodyTemp || 39.1}°C.`
        });
      }

      const ai = getGeminiClient();
      const prompt = `You are CanisCore's AI Veterinary Triage Protocol System. 
A dog named "${dogName}" (${breed}, ${age} years old, ${weight}kg) has triggered an Emergency Telemetry Spike or Manual Distress Alert.

LIVE TELEMETRY DATA:
- Heart Rate: ${heartRate} BPM (Normal Resting Range: 60-120 BPM depending on size)
- HRV (Heart Rate Variability): ${hrv} ms
- Respiratory Rate: ${respRate} breaths/min (Normal: 15-30)
- Body Temperature: ${bodyTemp}°C (Normal: 38.0 - 39.2°C, Overheating: >39.5°C, Critical: >40.5°C)
- Stress Index: ${stressIndex}/100
- Additional Owner Notes: "${notes || 'None provided'}"

Provide an immediate, authoritative emergency triage assessment structured in JSON with the following fields:
{
  "urgencyLevel": "CRITICAL" | "HIGH" | "MODERATE",
  "title": "Short punchy status title",
  "assessment": "2-3 concise sentences explaining the likely cause (e.g., severe heatstroke, cardiac arrhythmia, acute distress)",
  "immediateActions": ["Action 1", "Action 2", "Action 3"],
  "redFlagsToWatch": ["Red flag 1", "Red flag 2"],
  "vetNote": "Short concise summary statement to present to the emergency veterinarian upon arrival"
}

Respond strictly with valid JSON. Do not wrap in extra markdown if possible or use pure JSON.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
      });

      const rawText = response.text || '';
      const cleanJsonStr = rawText.replace(/```json/gi, '').replace(/```/g, '').trim();
      
      try {
        const parsedData = JSON.parse(cleanJsonStr);
        res.json(parsedData);
      } catch {
        res.json({
          urgencyLevel: 'HIGH',
          title: 'High Stress & Heat Advisory Triggered',
          assessment: `Telemetry shows elevated HR (${heartRate} BPM) and temperature (${bodyTemp}°C) for ${dogName}. Immediate cooling and rest required.`,
          immediateActions: [
            'Move dog into air-conditioned shade immediately.',
            'Offer small sips of cool (not ice cold) water.',
            'Apply cool damp towels to paw pads, groin, and neck.'
          ],
          redFlagsToWatch: ['Glazed eyes or unresponsiveness', 'Excessive panting with dark red gums', 'Collapse or muscle tremors'],
          vetNote: `Distress alert for ${breed}, HR ${heartRate} BPM, Temp ${bodyTemp}°C.`
        });
      }
    } catch (err: any) {
      console.error('Gemini Emergency Protocol error:', err);
      res.json({
        urgencyLevel: 'HIGH',
        title: 'Telemetry & Health Distress Advisory',
        assessment: 'Automatic triage protocol active. Live telemetry indicates heightened physiological exertion.',
        immediateActions: [
          'Bring dog to a shaded, well-ventilated resting area.',
          'Provide clean drinking water.',
          'Monitor breathing and gum coloration.'
        ],
        redFlagsToWatch: ['Disorientation or ataxia', 'Persistent excessive panting'],
        vetNote: 'Veterinary evaluation advised if elevated heart rate or temperature persists.'
      });
    }
  });

  // --- GEMINI AI VET CHAT ASSISTANT ENDPOINT ---
  app.post('/api/ai/vet-chat', async (req, res) => {
    try {
      const { userMessage, dogContext } = req.body;

      if (!process.env.GEMINI_API_KEY) {
        return res.json({
          reply: `Thank you for reaching out regarding ${dogContext?.name || 'your dog'}. About "${userMessage}": Ensure your dog remains hydrated, rests in a temperature-controlled environment, and avoids sudden overexertion. If symptoms persist or worsen, please contact an emergency veterinarian.`
        });
      }

      const ai = getGeminiClient();
      const prompt = `You are CanisCore's AI Veterinary Assistant. You provide expert, compassionate, and precise health, behavior, and care advice for dog owners.

Current Dog Context:
- Name: ${dogContext?.name || 'Dog'}
- Breed: ${dogContext?.breed || 'Unknown'}
- Age: ${dogContext?.age || 3} yrs, Weight: ${dogContext?.weight || 20} kg
- Recent HR: ${dogContext?.telemetry?.heartRate || 75} BPM

User Question: "${userMessage}"

Provide a warm, professional response (around 2-3 paragraphs max) formatted with bullet points if giving actionable advice. Include a reminder that in severe or sudden emergencies, direct veterinary care is essential.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
      });

      res.json({ reply: response.text });
    } catch (err: any) {
      console.error('Gemini Vet Chat error:', err);
      res.json({
        reply: 'Our AI Veterinary Assistant is analyzing telemetry data. Please ensure your pet has fresh water, a cool resting space, and contact your primary vet if immediate health concerns arise.'
      });
    }
  });

  // Vite Middleware for development mode
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`[CanisCore] Full-Stack Express Server running on http://0.0.0.0:${PORT}`);
  });
  server.keepAliveTimeout = 120000;
  server.headersTimeout = 120500;
}

startServer();
