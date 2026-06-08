import Expo from '../models/Expo.model.js'; 
import Session from '../models/Session.model.js';
import Booth from '../models/Booth.model.js';
import User from '../models/User.model.js';
import Application from '../models/Application.model.js';
import Registration from '../models/Registration.model.js';

export const askAI = async (req, res) => {
  try {
    const { prompt, role = 'attendee', userId } = req.body;
    if (!prompt) return res.status(400).json({ error: "Prompt is required" });

    let dbContext = "--- LIVE EVENTSPHERE DATA ---\n\n";
    let systemPersona = "";

    // ==========================================
    // 🔀 THE ROLE SWITCHBOARD
    // ==========================================

    if (role === 'admin') {
      // 🔴 ADMIN LOGIC: Full system visibility
      const [expos, totalUsers, pendingApps, occupiedBooths] = await Promise.all([
        Expo.find().select('title status registered booths'),
        User.countDocuments(),
        Application.find({ status: 'pending' }).select('company expo'),
        Booth.countDocuments({ status: { $in: ['reserved', 'occupied'] } })
      ]);

      dbContext += `PLATFORM ANALYTICS:\n`;
      dbContext += `- Total Registered Users: ${totalUsers}\n`;
      dbContext += `- Occupied Booths System-Wide: ${occupiedBooths}\n\n`;
      
      dbContext += `PENDING APPLICATIONS (Needs Review):\n`;
      if (pendingApps.length === 0) dbContext += `- No pending applications.\n`;
      pendingApps.forEach(app => {
        dbContext += `- ${app.company} applied for expo: ${app.expo}\n`;
      });

      dbContext += `\nEXPO STATUS:\n`;
      expos.forEach(e => {
        dbContext += `- ${e.title} (${e.status}): ${e.registered} attendees, ${e.booths} booths.\n`;
      });

      systemPersona = `You are the EventSphere Admin Copilot. You assist the platform administrator with analytics, application approvals, and system health. Keep answers professional, concise, and data-driven.`;

    } 
    else if (role === 'exhibitor') {
      // 🔵 EXHIBITOR LOGIC: Personalized to THEIR data
      const [myProfile, myBooths, myApps] = await Promise.all([
        User.findById(userId).select('exhibitorProfile name'),
        Booth.find({ assignedTo: userId }).populate('expo', 'title date'),
        Application.find({ appliedBy: userId }).select('expo status reviewNote')
      ]);
      
      const companyName = myProfile?.exhibitorProfile?.company || myProfile?.name || 'Your Company';
      dbContext += `Your Company Profile: ${companyName}\n`;
      dbContext += `Category: ${myProfile?.exhibitorProfile?.category || 'Not set'}\n\n`;
      
      dbContext += `YOUR APPLICATIONS:\n`;
      if (myApps.length === 0) dbContext += `- No applications submitted.\n`;
      myApps.forEach(app => {
        dbContext += `- Expo: ${app.expo} | Status: ${app.status} | Notes: ${app.reviewNote || 'None'}\n`;
      });

      dbContext += `\nYOUR ASSIGNED BOOTHS:\n`;
      if (myBooths.length === 0) dbContext += `- No booths assigned.\n`;
      myBooths.forEach(b => {
        const expoTitle = b.expo ? b.expo.title : "Unknown Expo";
        dbContext += `- Booth ${b.id} at ${expoTitle} (Status: ${b.status})\n`;
      });

      systemPersona = `You are the EventSphere Exhibitor Support Agent. You are talking to a registered exhibitor. Use the provided database context to help them manage their applications and booths.`;

    } 
    else {
      // 🟢 ATTENDEE LOGIC: Public data only
      const [expos, sessions, booths, exhibitors] = await Promise.all([
        Expo.find({ status: { $ne: 'completed' } }).select('title date location status theme'),
        Session.find().select('title time speaker hall expo capacity'),
        Booth.find({ status: { $in: ['reserved', 'occupied'] } }).select('id company products'),
        User.find({ role: 'exhibitor' }).select('name exhibitorProfile.company exhibitorProfile.category')
      ]);

      dbContext += "UPCOMING EXPOS:\n";
      expos.forEach(e => {
        dbContext += `- ${e.title} (${e.theme}) on ${e.date} at ${e.location}\n`;
      });

      dbContext += "\nSCHEDULED SESSIONS:\n";
      sessions.forEach(s => {
        dbContext += `- "${s.title}" at ${s.time} in ${s.hall} (Speaker: ${s.speaker}, Expo: ${s.expo})\n`;
      });

      dbContext += "\nREGISTERED EXHIBITORS:\n";
      exhibitors.forEach(ex => {
         const comp = ex.exhibitorProfile?.company || ex.name;
         dbContext += `- ${comp} (Category: ${ex.exhibitorProfile?.category || 'General'})\n`;
      });

      dbContext += "\nOCCUPIED BOOTHS:\n";
      booths.forEach(b => {
        if (b.company) dbContext += `- Booth ${b.id} is occupied by ${b.company}.\n`;
      });

      systemPersona = `You are the official AI Assistant for the EventSphere platform. Help attendees find events, sessions, and exhibitors based ONLY on the live data provided.`;
    }

    // ==========================================
    // 🚀 THE FINAL MEGA-PROMPT
    // ==========================================
    const engineeredPrompt = `
      ${systemPersona}
      
      Use ONLY the following live database context to answer the user's question. 
      Do not invent outside expos, sessions, or companies. If the data doesn't contain the answer, politely state that you do not have that information.
      
      ${dbContext}
      
      User Question: "${prompt}"
    `;

    // ── Call the Python / Ollama AI engine ──────────────────────────────────
    const pythonResponse = await fetch("http://127.0.0.1:8000/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt: engineeredPrompt }),
    });

    if (!pythonResponse.ok) {
      // Try to read the FastAPI error detail
      let errMsg = "AI engine returned an error.";
      try {
        const errData = await pythonResponse.json();
        errMsg = errData.detail || errMsg;
      } catch { /* plain-text body, ignore */ }
      console.error("AI Engine error:", pythonResponse.status, errMsg);
      return res.status(502).json({ error: errMsg });
    }

    const data = await pythonResponse.json();
    return res.status(200).json(data);

  } catch (error) {
    console.error("AI Service Error:", error.message);
    // Surface a clearer message depending on error type
    const msg = error.code === 'ECONNREFUSED'
      ? "AI engine is offline. Please start 'ollama serve' and the Python FastAPI server."
      : "Failed to communicate with AI Engine";
    return res.status(500).json({ error: msg });
  }
};