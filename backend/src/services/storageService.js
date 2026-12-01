import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.join(__dirname, '..', 'data', 'db.json');

/**
 * StorageService provides a repository abstraction over the local JSON demo database.
 * Replace this implementation with MongoDB (Mongoose) or PostgreSQL (Prisma/pg)
 * without changing route handlers or business logic.
 */
class JsonStorageService {
  async readDb() {
    const raw = await fs.readFile(DB_PATH, 'utf-8');
    return JSON.parse(raw);
  }

  async findUserByEmail(email) {
    const db = await this.readDb();
    const normalized = email.trim().toLowerCase();
    return (db.users || []).find((u) => u.email.toLowerCase() === normalized) || null;
  }

  async createUser(user) {
    const db = await this.readDb();
    db.users = [user, ...(db.users || [])];
    await this.writeDb(db);
    return user;
  }

  async writeDb(data) {
    const tempPath = `${DB_PATH}.tmp`;
    await fs.writeFile(tempPath, JSON.stringify(data, null, 2), 'utf-8');
    await fs.rename(tempPath, DB_PATH);
  }

  async getHealthRecords() {
    const db = await this.readDb();
    return db.healthRecords || [];
  }

  async addHealthRecord(record) {
    const db = await this.readDb();
    db.healthRecords = [record, ...(db.healthRecords || [])];
    await this.writeDb(db);
    return record;
  }

  async updateHealthRecord(id, updates) {
    const db = await this.readDb();
    const index = (db.healthRecords || []).findIndex((r) => r.id === id);
    if (index === -1) return null;
    db.healthRecords[index] = { ...db.healthRecords[index], ...updates, id };
    await this.writeDb(db);
    return db.healthRecords[index];
  }

  async deleteHealthRecord(id) {
    const db = await this.readDb();
    const before = (db.healthRecords || []).length;
    db.healthRecords = (db.healthRecords || []).filter((r) => r.id !== id);
    if (db.healthRecords.length === before) return false;
    await this.writeDb(db);
    return true;
  }

  async getDoctors() {
    const db = await this.readDb();
    return db.doctors || [];
  }

  async getLabs() {
    const db = await this.readDb();
    return db.labs || [];
  }

  async getReminders() {
    const db = await this.readDb();
    return db.reminders || [];
  }

  async addReminder(reminder) {
    const db = await this.readDb();
    db.reminders = [reminder, ...(db.reminders || [])];
    await this.writeDb(db);
    return reminder;
  }
}

export const storageService = new JsonStorageService();
