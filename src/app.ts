import 'dotenv/config';
import express, { Application } from 'express';
import { requestLogger, notFoundHandler, errorHandler } from './middlewares/index';
import postRoutes from './routes/postRoutes';
import commentRoutes from './routes/commentRoutes';
import { sequelize } from './models/index';

const app: Application = express();
const PORT: number = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(requestLogger);

app.use('/api/post', postRoutes);
app.use('/api/post-comment', commentRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

const start = async (): Promise<void> => {
  try {
    await sequelize.authenticate();
    console.log('Koneksi database berhasil');
    app.listen(PORT, () => {
      console.log(`Server berjalan di http://localhost:${PORT}`);
    });
  } catch (err: any) {
    console.error('Gagal koneksi database:', err.message);
    process.exit(1);
  }
};

start();
