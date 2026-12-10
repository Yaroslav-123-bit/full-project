import session from "express-session";

const sessionMiddleware = session({
  secret: process.env.SESSION_SECRET || "development-session-secret",
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false,
    httpOnly: true,
    maxAge: 15 * 60 * 1000,
  },
});

export default sessionMiddleware;
