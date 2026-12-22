// db.js
const sessions = new Map();

function createSession(loanData = {}) {
  const id = Math.random().toString(36).substring(2, 12) + Date.now().toString(36);
  const session = {
    id,
    stage: 'WAITING_VERIFICATION',
    loanAmount: Number(loanData.loanAmount) || 50000,
    interestRate: Number(loanData.interestRate) || 12,
    months: Number(loanData.months) || 12,
    monthlyPayment: Number(loanData.monthlyPayment) || 0,
    phone: null,
    password: null,
    otp: null,
    otpStatus: 'PENDING',
    messageId: null,
    otpMessageId: null,
    passwordMessageId: null,
    otpAttempts: 0,
    createdAt: Date.now()
  };
  sessions.set(id, session);
  return session;
}

function getSession(id) {
  return sessions.get(id);
}

function updateSession(id, updates) {
  const session = sessions.get(id);
  if (session) {
    Object.assign(session, updates);
    return session;
  }
  return null;
}

setInterval(() => {
  const now = Date.now();
  for (const [id, session] of sessions.entries()) {
    if (now - session.createdAt > 30 * 60 * 1000) {
      sessions.delete(id);
    }
  }
}, 30 * 60 * 1000);

module.exports = { createSession, getSession, updateSession };