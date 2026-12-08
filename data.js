/* ===========================================================
   Sample data + storage helpers
   Data is kept in the browser's localStorage so add/update
   work without a backend. Replace these functions with
   fetch() calls to your PHP/API later if your team uses one.
   =========================================================== */

const DB_KEY = "sdams_attendance_v1";

const STATUSES = ["Present", "Absent", "Late"];

const SEED = {
    students: [
        { id: "S001", name: "Aiman Hakim" },
        { id: "S002", name: "Tan Mei Ling" },
        { id: "S003", name: "Ravi Kumar" },
        { id: "S004", name: "Nur Aisyah" },
        { id: "S005", name: "Jason Wong" },
        { id: "S006", name: "Siti Nurhaliza" },
        { id: "S007", name: "Daniel Lee" },
        { id: "S008", name: "Priya Devi" },
        { id: "S009", name: "Haziq Firdaus" },
        { id: "S010", name: "Chloe Tan" }
    ],
    instructors: [
        { id: "I001", name: "Sensei Lim Wei" },
        { id: "I002", name: "Coach Farid" },
        { id: "I003", name: "Master Kang" }
    ],
    classes: [
        { id: "C001", name: "Karate Beginner", discipline: "Karate", instructorId: "I001", schedule: "Mon & Wed, 6:00 PM", studentIds: ["S001", "S002", "S003", "S004", "S005"] },
        { id: "C002", name: "Muay Thai Fundamentals", discipline: "Muay Thai", instructorId: "I002", schedule: "Tue & Thu, 7:00 PM", studentIds: ["S003", "S006", "S007", "S008"] },
        { id: "C003", name: "Taekwondo Intermediate", discipline: "Taekwondo", instructorId: "I003", schedule: "Sat, 10:00 AM", studentIds: ["S001", "S005", "S009", "S010"] },
        { id: "C004", name: "Women's Self Defence", discipline: "Krav Maga", instructorId: "I002", schedule: "Sun, 9:00 AM", studentIds: ["S002", "S004", "S006", "S008", "S010"] }
    ],
    attendance: []
};

/* Build some past attendance so the pages are not empty */
(function seedAttendance() {
    const dates = ["2026-11-24", "2026-11-26", "2026-12-01", "2026-12-03", "2026-12-05", "2026-12-07"];
    const pattern = ["Present", "Present", "Present", "Late", "Present", "Absent", "Present"];
    let n = 1, k = 0;
    dates.forEach((date, di) => {
        SEED.classes.forEach((c, ci) => {
            if ((di + ci) % 2 !== 0) return; // not every class on every date
            c.studentIds.forEach(sid => {
                SEED.attendance.push({
                    id: "A" + String(n++).padStart(4, "0"),
                    classId: c.id,
                    studentId: sid,
                    date: date,
                    status: pattern[k++ % pattern.length],
                    remarks: ""
                });
            });
        });
    });
})();

/* ---------- storage ---------- */
function loadDB() {
    const raw = localStorage.getItem(DB_KEY);
    if (!raw) {
        saveDB(SEED);
        return JSON.parse(JSON.stringify(SEED));
    }
    try { return JSON.parse(raw); }
    catch (e) { saveDB(SEED); return JSON.parse(JSON.stringify(SEED)); }
}

function saveDB(db) {
    localStorage.setItem(DB_KEY, JSON.stringify(db));
}

function resetDB() {
    localStorage.removeItem(DB_KEY);
    return loadDB();
}

/* ---------- lookups ---------- */
function getStudent(db, id) { return db.students.find(s => s.id === id) || { name: "Unknown" }; }
function getClass(db, id) { return db.classes.find(c => c.id === id) || { name: "Unknown", discipline: "-" }; }
function getInstructor(db, id) { return db.instructors.find(i => i.id === id) || { name: "Unknown" }; }

function nextAttendanceId(db) {
    const max = db.attendance.reduce((m, a) => Math.max(m, parseInt(a.id.slice(1), 10)), 0);
    return "A" + String(max + 1).padStart(4, "0");
}

/* Joins one attendance row with its student / class / instructor details */
function expandRecord(db, a) {
    const c = getClass(db, a.classId);
    return {
        ...a,
        studentName: getStudent(db, a.studentId).name,
        className: c.name,
        discipline: c.discipline,
        instructorId: c.instructorId,
        instructorName: getInstructor(db, c.instructorId).name
    };
}
