import passport from "passport";

export const ensureAuth = passport.authenticate("jwt", { session: false });
