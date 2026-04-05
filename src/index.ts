import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import { getClothingRoutes } from './routes/clothing-routes.ts';
import { getCategoryRoutes } from './routes/category-routes.ts';
import { getImageRoutes } from './routes/image-routes.ts';
import { getOutfitRoutes } from './routes/outfit-routes.ts';

dotenv.config();

const app = express();
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

app.use(cors());
app.use(express.json());

app.use('/api/clothes', getClothingRoutes(prisma));
app.use('/api/categories', getCategoryRoutes(prisma));
app.use('/api/images', getImageRoutes());
app.use('/api/outfits', getOutfitRoutes(prisma));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server on http://localhost:${PORT}`));