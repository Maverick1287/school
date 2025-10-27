const fs = require('fs');
const path = require('path');

// Simple in-memory database using JSON files
class SimpleDB {
  constructor() {
    this.dataPath = path.join(__dirname, 'data');
    this.ensureDataDir();
    this.loadData();
  }

  ensureDataDir() {
    if (!fs.existsSync(this.dataPath)) {
      fs.mkdirSync(this.dataPath, { recursive: true });
    }
  }

  loadData() {
    this.tables = {
      users: this.loadTable('users'),
      students: this.loadTable('students'),
      teachers: this.loadTable('teachers'),
      classes: this.loadTable('classes'),
      class_schedules: this.loadTable('class_schedules'),
      student_enrollments: this.loadTable('student_enrollments'),
      assignments: this.loadTable('assignments'),
      grades: this.loadTable('grades'),
      attendance: this.loadTable('attendance'),
      comments: this.loadTable('comments'),
      schedules: this.loadTable('schedules'),
      // Admin schedule builder tables
      bell_schedules: this.loadTable('bell_schedules'),
      bell_schedule_periods: this.loadTable('bell_schedule_periods'),
      grade_requirements: this.loadTable('grade_requirements'),
      teacher_subjects: this.loadTable('teacher_subjects'),
      school_schedule: this.loadTable('school_schedule'),
      student_schedule_overrides: this.loadTable('student_schedule_overrides'),
      // Quick actions tables
      lesson_plans: this.loadTable('lesson_plans'),
      messages: this.loadTable('messages'),
      announcements: this.loadTable('announcements'),
      // Messaging system tables
      conversations: this.loadTable('conversations')
    };
  }

  loadTable(tableName) {
    const filePath = path.join(this.dataPath, `${tableName}.json`);
    if (fs.existsSync(filePath)) {
      return JSON.parse(fs.readFileSync(filePath, 'utf8'));
    }
    // Create empty file if it doesn't exist
    try {
      fs.writeFileSync(filePath, '[]');
      return [];
    } catch (error) {
      console.warn(`Could not create ${tableName}.json:`, error.message);
      return [];
    }
  }

  saveTable(tableName) {
    const filePath = path.join(this.dataPath, `${tableName}.json`);
    fs.writeFileSync(filePath, JSON.stringify(this.tables[tableName], null, 2));
  }

  insert(tableName, data) {
    if (!this.tables[tableName]) {
      this.tables[tableName] = [];
    }
    
    const id = this.tables[tableName].length > 0 
      ? Math.max(...this.tables[tableName].map(row => row.id || 0)) + 1 
      : 1;
    
    const newRow = { id, ...data };
    this.tables[tableName].push(newRow);
    this.saveTable(tableName);
    return { lastInsertRowid: id };
  }

  find(tableName, condition = {}) {
    if (!this.tables[tableName]) {
      return [];
    }
    
    return this.tables[tableName].filter(row => {
      return Object.keys(condition).every(key => row[key] === condition[key]);
    });
  }

  findOne(tableName, condition = {}) {
    const results = this.find(tableName, condition);
    return results.length > 0 ? results[0] : null;
  }

  update(tableName, condition, updates) {
    if (!this.tables[tableName]) {
      return { changes: 0 };
    }
    
    let changes = 0;
    this.tables[tableName] = this.tables[tableName].map(row => {
      const matches = Object.keys(condition).every(key => row[key] === condition[key]);
      if (matches) {
        changes++;
        return { ...row, ...updates };
      }
      return row;
    });
    
    if (changes > 0) {
      this.saveTable(tableName);
    }
    
    return { changes };
  }

  delete(tableName, condition) {
    if (!this.tables[tableName]) {
      return { changes: 0 };
    }
    
    const originalLength = this.tables[tableName].length;
    this.tables[tableName] = this.tables[tableName].filter(row => {
      return !Object.keys(condition).every(key => row[key] === condition[key]);
    });
    
    const changes = originalLength - this.tables[tableName].length;
    if (changes > 0) {
      this.saveTable(tableName);
    }
    
    return { changes };
  }

  // Custom query method for complex joins
  query(sql) {
    // Simple query parser for basic SELECT statements
    const selectMatch = sql.match(/SELECT\s+(.*?)\s+FROM\s+(\w+)(?:\s+WHERE\s+(.*?))?(?:\s+ORDER BY\s+(.*?))?$/i);
    if (!selectMatch) {
      return [];
    }

    const [, fields, tableName, whereClause, orderBy] = selectMatch;
    let results = this.tables[tableName] || [];

    // Simple WHERE clause parsing
    if (whereClause) {
      const conditions = whereClause.split(' AND ');
      results = results.filter(row => {
        return conditions.every(condition => {
          const [field, operator, value] = condition.trim().split(/\s+/);
          if (operator === '=') {
            return row[field] == value;
          }
          return true;
        });
      });
    }

    // Simple ORDER BY parsing
    if (orderBy) {
      const [field, direction] = orderBy.split(/\s+/);
      results.sort((a, b) => {
        const aVal = a[field];
        const bVal = b[field];
        if (direction === 'DESC') {
          return bVal > aVal ? 1 : -1;
        }
        return aVal > bVal ? 1 : -1;
      });
    }

    return results;
  }
}

module.exports = SimpleDB;