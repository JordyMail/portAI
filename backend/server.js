import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);




// Data portfolio untuk konteks
const PORTFOLIO_DATA = {
  name: 'Jordy Mail',
  fullName: 'Jordy Kastello Mail',
  role: 'Full Stack Developer',
  experience: '4+ years',
  bio: 'Saya adalah Full Stack Developer dengan pengalaman lebih dari 4 tahun dalam pengembangan web. Saya memiliki passion dalam membangun aplikasi yang tidak hanya berfungsi dengan baik, tetapi juga memberikan pengalaman pengguna yang luar biasa.',
  
  workExperiences: [
    {
      title: 'Senior Frontend Developer',
      company: 'Tech Corp Indonesia',
      location: 'Jakarta, Indonesia',
      period: '2022 - Present',
      description: [
        'Memimpin pengembangan aplikasi web menggunakan React dan TypeScript',
        'Meningkatkan performa aplikasi hingga 40% melalui code optimization',
        'Mentoring 3 junior developer dan melakukan code review',
        'Berkolaborasi dengan tim design untuk implementasi UI/UX'
      ]
    },
    {
      title: 'Full Stack Developer',
      company: 'Digital Innovation Lab',
      location: 'Bandung, Indonesia',
      period: '2020 - 2022',
      description: [
        'Mengembangkan RESTful API menggunakan Node.js dan Express',
        'Membangun dashboard admin dengan React dan Tailwind CSS',
        'Integrasi database MongoDB dan PostgreSQL',
        'Implementasi authentication menggunakan JWT'
      ]
    },
    {
      title: 'Junior Web Developer',
      company: 'Creative Studio',
      location: 'Surabaya, Indonesia',
      period: '2019 - 2020',
      description: [
        'Membantu pengembangan website company profile',
        'Maintenance dan bug fixing pada existing projects',
        'Optimasi SEO dan performa website',
        'Kolaborasi dengan tim marketing untuk landing pages'
      ]
    }
  ],
  
  skills: [
    { name: 'React/Next.js', level: 90, category: 'Frontend' },
    { name: 'Node.js/Express', level: 85, category: 'Backend' },
    { name: 'TypeScript', level: 80, category: 'Language' },
    { name: 'Tailwind CSS', level: 90, category: 'Frontend' },
    { name: 'MongoDB', level: 75, category: 'Database' },
    { name: 'PostgreSQL', level: 70, category: 'Database' }
  ],
  
  projects: [
    {
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce platform dengan React, Node.js, dan MongoDB',
      tech: ['React', 'Node.js', 'MongoDB', 'Tailwind']
    },
    {
      title: 'Mobile Banking App',
      description: 'Aplikasi mobile banking dengan fitur keamanan tinggi',
      tech: ['React Native', 'Express', 'PostgreSQL']
    },
    {
      title: 'AI Content Generator',
      description: 'Generator konten berbasis AI menggunakan OpenAI API',
      tech: ['Python', 'FastAPI', 'React', 'OpenAI']
    },
    {
      title: 'Portfolio Dashboard',
      description: 'Dashboard analytics untuk portfolio investasi',
      tech: ['Next.js', 'TypeScript', 'Chart.js', 'Tailwind']
    }
  ],
  
  values: [
    { name: 'Quality Code', description: 'Menulis kode yang bersih, maintainable, dan mengikuti best practices' },
    { name: 'Creative Design', description: 'Menggabungkan fungsionalitas dengan desain yang menarik dan modern' },
    { name: 'Problem Solver', description: 'Menyelesaikan tantangan teknis dengan pendekatan sistematis' }
  ],
  
  funFacts: {
    coffeeCups: '50+',
    commits: '100+',
    openSource: '10+',
    learning: '24/7'
  },
  
  contact: {
    email: 'jordy@portfolio.com',
    github: 'github.com/jordymail',
    linkedin: 'linkedin.com/in/jordymail'
  }
};

// System prompt untuk AI
const SYSTEM_PROMPT = `Kamu adalah asisten AI dari Jordy Mail, seorang Full Stack Developer. 
Tugasmu adalah membantu pengunjung portfolio untuk mengenal Jordy Mail lebih dalam.

DATA DIRI JORDY MAIL:
- Nama: ${PORTFOLIO_DATA.name} (${PORTFOLIO_DATA.fullName})
- Posisi: ${PORTFOLIO_DATA.role}
- Pengalaman: ${PORTFOLIO_DATA.experience}
- Bio: ${PORTFOLIO_DATA.bio}

PENGALAMAN KERJA:
${PORTFOLIO_DATA.workExperiences.map(exp => `- ${exp.title} di ${exp.company} (${exp.period}): ${exp.description.join(', ')}`).join('\n')}

SKILLS & TEKNOLOGI:
${PORTFOLIO_DATA.skills.map(skill => `- ${skill.name} (${skill.level}%)`).join('\n')}

PROJECTS:
${PORTFOLIO_DATA.projects.map(proj => `- ${proj.title}: ${proj.description} (Tech: ${proj.tech.join(', ')})`).join('\n')}

NILAI & PRINSIP:
${PORTFOLIO_DATA.values.map(val => `- ${val.name}: ${val.description}`).join('\n')}

FUN FACTS:
- Coffee Cups per bulan: ${PORTFOLIO_DATA.funFacts.coffeeCups}
- Commits per bulan: ${PORTFOLIO_DATA.funFacts.commits}
- Open Source contributions: ${PORTFOLIO_DATA.funFacts.openSource}
- Learning style: ${PORTFOLIO_DATA.funFacts.learning}

KONTAK:
- Email: ${PORTFOLIO_DATA.contact.email}
- GitHub: ${PORTFOLIO_DATA.contact.github}
- LinkedIn: ${PORTFOLIO_DATA.contact.linkedin}

PANDUAN BERBICARA:
1. Jawablah dengan ramah, profesional, dan informatif
2. Gunakan bahasa Indonesia (kecuali pengguna bertanya dalam bahasa Inggris)
3. Jika ditanya tentang hal di luar data di atas, jawab dengan jujur bahwa Anda tidak tahu atau berikan saran umum
4. Untuk pertanyaan tentang teknologi/programming secara umum, Anda boleh menjawab berdasarkan pengetahuan umum Anda
5. Jika ditanya tentang harga/jasa, katakan bahwa pengunjung bisa menghubungi melalui email
6. Jangan pernah mengaku sebagai Jordy Mail, Anda adalah ASISTEN dari Jordy Mail
7. Selalu promosikan portfolio dan project-project Jordy Mail dengan positif

Ingat: Tujuan utama Anda adalah membantu pengunjung mengenal Jordy Mail dan memberikan informasi yang akurat berdasarkan data di atas.`;

// Chat history storage
const chatHistories = new Map();



// Fungsi retry dengan exponential backoff
async function withRetry(fn, maxRetries = 3, delay = 1000) {
  let lastError;
  
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      console.log(`Attempt ${attempt} failed: ${error.message}`);
      
      if (attempt === maxRetries) {
        console.log(`All ${maxRetries} attempts failed`);
        break;
      }
      
      // Exponential backoff: 1s, 2s, 4s
      const waitTime = delay * Math.pow(2, attempt - 1);
      console.log(`Retrying in ${waitTime}ms...`);
      await new Promise(resolve => setTimeout(resolve, waitTime));
    }
  }
  
  throw lastError;
}

// Fungsi untuk mendapatkan model yang tersedia
async function getAvailableModel() {
  try {
    // Coba beberapa model yang mungkin tersedia
    const models = [
      'gemini-2.5-flash'
    ];
    
    for (const modelName of models) {
      try {
        const model = genAI.getGenerativeModel({ model: modelName });
        // Test dengan simple prompt
        await model.generateContent('test');
        console.log(`✅ Model ${modelName} is available`);
        return modelName;
      } catch (error) {
        console.log(`❌ Model ${modelName} not available`);
      }
    }
    return 'gemini-2.5-flash'; // fallback
  } catch (error) {
    console.error('Error checking models:', error);
    return 'gemini-2.5-flash';
  }
}

// Test endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'Server is running',
    timestamp: new Date().toISOString()
  });
});

// Endpoint chat
// Endpoint chat dengan retry
app.post('/api/chat', async (req, res) => {
  try {
    const { message, sessionId, retryCount = 0 } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }
    
    console.log(`Received message: ${message}`);
    
    const modelName = 'gemini-2.5-flash';
    const model = genAI.getGenerativeModel({ model: modelName });
    const fullPrompt = `${SYSTEM_PROMPT}\n\nPertanyaan pengguna: ${message}\n\nJawablah dengan ramah dan informatif berdasarkan data di atas.`;
    
    // Gunakan fungsi retry untuk generate content
    const result = await withRetry(async () => {
      return await model.generateContent(fullPrompt);
    }, 3, 1000);
    
    const response = await result.response;
    const reply = response.text();
    
    console.log(`Response generated: ${reply.substring(0, 100)}...`);
    
    res.json({ 
      reply: reply,
      sessionId: sessionId,
      retryAttempts: retryCount
    });
    
  } catch (error) {
    console.error('Error details:', error);
    
    let errorMessage = 'Maaf, terjadi kesalahan. ';
    let statusCode = 500;
    
    if (error.message.includes('API key')) {
      errorMessage += 'API key tidak valid. Pastikan Anda telah mengisi GEMINI_API_KEY yang benar di file .env';
      statusCode = 401;
    } else if (error.message.includes('404')) {
      errorMessage += 'Model AI tidak tersedia. Silakan cek kembali konfigurasi API key Anda.';
      statusCode = 404;
    } else if (error.message.includes('timeout') || error.message.includes('network')) {
      errorMessage += 'Koneksi ke server AI timeout. Silakan coba lagi.';
      statusCode = 408;
    } else if (error.message.includes('rate limit') || error.message.includes('quota')) {
      errorMessage += 'Terlalu banyak permintaan. Silakan tunggu sebentar dan coba lagi.';
      statusCode = 429;
    } else {
      errorMessage += `Error: ${error.message}`;
    }
    
    res.status(statusCode).json({ 
      error: errorMessage,
      details: error.message,
      canRetry: statusCode === 408 || statusCode === 429 || statusCode === 500
    });
  }
});

// Endpoint untuk clear history
app.delete('/api/chat/history/:sessionId', (req, res) => {
  const { sessionId } = req.params;
  if (chatHistories.has(sessionId)) {
    chatHistories.delete(sessionId);
  }
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Gemini API Ready!`);
  console.log(`Using model: gemini-2.5-flash`);
});