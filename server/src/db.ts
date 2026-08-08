import { Pool } from 'pg';
import { config } from './config';

export const pool = config.databaseUrl
  ? new Pool({ connectionString: config.databaseUrl })
  : new Pool({
      host: config.pg.host,
      port: config.pg.port,
      user: config.pg.user,
      password: config.pg.password,
      database: config.pg.database
    });

export async function initSchema(): Promise<void> {
  const client = await pool.connect();
  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(120) NOT NULL,
        email VARCHAR(160) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        role VARCHAR(30) NOT NULL DEFAULT 'staff',
        avatar VARCHAR(255),
        created_at TIMESTAMPTZ DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS programmes (
        id SERIAL PRIMARY KEY,
        title VARCHAR(200) NOT NULL,
        slug VARCHAR(200) UNIQUE NOT NULL,
        category VARCHAR(100) DEFAULT 'Training',
        icon VARCHAR(20) DEFAULT '🎓',
        description TEXT,
        duration VARCHAR(100),
        requirements TEXT[] DEFAULT '{}',
        outcomes TEXT[] DEFAULT '{}',
        careers TEXT[] DEFAULT '{}',
        featured BOOLEAN DEFAULT FALSE,
        image VARCHAR(255),
        created_at TIMESTAMPTZ DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS certifications (
        id SERIAL PRIMARY KEY,
        title VARCHAR(200) NOT NULL,
        provider VARCHAR(120) DEFAULT '',
        icon VARCHAR(20) DEFAULT '🏆',
        description TEXT,
        category VARCHAR(100) DEFAULT 'IT',
        duration VARCHAR(100),
        featured BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS news (
        id SERIAL PRIMARY KEY,
        title VARCHAR(200) NOT NULL,
        slug VARCHAR(200) UNIQUE NOT NULL,
        excerpt TEXT,
        content TEXT,
        image VARCHAR(255),
        published BOOLEAN DEFAULT TRUE,
        published_at TIMESTAMPTZ DEFAULT NOW(),
        created_at TIMESTAMPTZ DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS events (
        id SERIAL PRIMARY KEY,
        title VARCHAR(200) NOT NULL,
        description TEXT,
        event_date TIMESTAMPTZ,
        location VARCHAR(200),
        image VARCHAR(255),
        created_at TIMESTAMPTZ DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS testimonials (
        id SERIAL PRIMARY KEY,
        name VARCHAR(120) NOT NULL,
        role VARCHAR(120) DEFAULT '',
        content TEXT,
        avatar VARCHAR(255),
        rating INT DEFAULT 5,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS gallery (
        id SERIAL PRIMARY KEY,
        title VARCHAR(200) DEFAULT '',
        category VARCHAR(100) DEFAULT 'campus',
        image VARCHAR(255) NOT NULL,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS partners (
        id SERIAL PRIMARY KEY,
        name VARCHAR(200) NOT NULL,
        type VARCHAR(100) DEFAULT 'company',
        logo VARCHAR(255),
        url VARCHAR(255),
        created_at TIMESTAMPTZ DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS faqs (
        id SERIAL PRIMARY KEY,
        question TEXT NOT NULL,
        answer TEXT,
        category VARCHAR(100) DEFAULT 'general',
        created_at TIMESTAMPTZ DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS applications (
        id SERIAL PRIMARY KEY,
        full_name VARCHAR(160) NOT NULL,
        email VARCHAR(160) NOT NULL,
        phone VARCHAR(60) DEFAULT '',
        programme VARCHAR(200) DEFAULT '',
        start_date DATE,
        status VARCHAR(30) DEFAULT 'pending',
        notes TEXT,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS media (
        id SERIAL PRIMARY KEY,
        filename VARCHAR(255) NOT NULL,
        url VARCHAR(500) NOT NULL,
        mime_type VARCHAR(120) DEFAULT '',
        size INT DEFAULT 0,
        category VARCHAR(100) DEFAULT 'images',
        created_at TIMESTAMPTZ DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS seo (
        id SERIAL PRIMARY KEY,
        page VARCHAR(120) UNIQUE NOT NULL,
        meta_title VARCHAR(200) DEFAULT '',
        meta_description TEXT,
        keywords TEXT,
        og_title VARCHAR(200) DEFAULT '',
        og_description TEXT,
        og_image VARCHAR(500),
        updated_at TIMESTAMPTZ DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS page_visits (
        id SERIAL PRIMARY KEY,
        path VARCHAR(255),
        visitor_ip VARCHAR(60),
        user_agent TEXT,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
    `);
    console.log('✅ Database schema is ready.');
  } finally {
    client.release();
  }
}

