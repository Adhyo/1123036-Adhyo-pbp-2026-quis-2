import { Sequelize } from 'sequelize';
import * as dotenv from 'dotenv';
import { initPost } from './post';
import { initComment } from './comment';

dotenv.config();

const env = process.env.NODE_ENV || 'development';

const config: any = require('../config/database')[env];

export const sequelize = new Sequelize(
  config.database,
  config.username,
  config.password,
  config
);

const Post = initPost(sequelize);
const Comment = initComment(sequelize);

Post.associate({ Comment });
Comment.associate({ Post });

const db = { sequelize, Sequelize, Post, Comment };

export { Post, Comment };
export default db;
