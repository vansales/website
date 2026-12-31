// New Year touches (logo hat, home page badge) show until the end of
// 7 Jan 2027 (Bangkok), then the normal look comes back by itself.
const ENDS = Date.parse("2027-01-08T00:00:00+07:00");

export const isNewYear = () => Date.now() < ENDS;
export const NEW_YEAR_BADGE = "🎉 Happy New Year 2027";
