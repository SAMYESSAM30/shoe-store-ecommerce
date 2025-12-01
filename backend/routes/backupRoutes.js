import express from 'express';
import mongoose from 'mongoose';
import { protect, admin } from '../middleware/auth.js';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = express.Router();

// Create backup
router.post('/create', protect, admin, async (req, res) => {
  try {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const backupDir = path.join(__dirname, '../backups');
    const backupFile = path.join(backupDir, `backup-${timestamp}.json`);

    // Ensure backup directory exists
    await fs.mkdir(backupDir, { recursive: true });

    // Get all collections
    const collections = await mongoose.connection.db.listCollections().toArray();
    const backup = {};

    for (const collection of collections) {
      const data = await mongoose.connection.db
        .collection(collection.name)
        .find({})
        .toArray();
      backup[collection.name] = data;
    }

    // Save backup
    await fs.writeFile(backupFile, JSON.stringify(backup, null, 2));

    res.json({
      message: 'Backup created successfully',
      file: backupFile,
      timestamp
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// List backups
router.get('/list', protect, admin, async (req, res) => {
  try {
    const backupDir = path.join(__dirname, '../backups');
    const files = await fs.readdir(backupDir);
    const backups = [];

    for (const file of files) {
      if (file.endsWith('.json')) {
        const filePath = path.join(backupDir, file);
        const stats = await fs.stat(filePath);
        backups.push({
          name: file,
          size: stats.size,
          createdAt: stats.birthtime
        });
      }
    }

    backups.sort((a, b) => b.createdAt - a.createdAt);
    res.json({ backups });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Restore backup
router.post('/restore/:filename', protect, admin, async (req, res) => {
  try {
    const backupDir = path.join(__dirname, '../backups');
    const backupFile = path.join(backupDir, req.params.filename);

    // Check if file exists
    try {
      await fs.access(backupFile);
    } catch {
      return res.status(404).json({ message: 'Backup file not found' });
    }

    // Read backup
    const backupData = JSON.parse(await fs.readFile(backupFile, 'utf8'));

    // Restore collections
    for (const [collectionName, data] of Object.entries(backupData)) {
      if (data.length > 0) {
        await mongoose.connection.db.collection(collectionName).deleteMany({});
        await mongoose.connection.db.collection(collectionName).insertMany(data);
      }
    }

    res.json({ message: 'Backup restored successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete backup
router.delete('/:filename', protect, admin, async (req, res) => {
  try {
    const backupDir = path.join(__dirname, '../backups');
    const backupFile = path.join(backupDir, req.params.filename);

    await fs.unlink(backupFile);
    res.json({ message: 'Backup deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;

