/* ==========================================================================
   BOOKING DATA — Fjellheim

   VEDLIGEHOLDELSE:
   Dette er den eneste fil du skal redigere for at opdatere kalenderen.

   Tilføj bookinger i BOOKINGS-arrayet nedenfor. Hver booking har:
   - startDate: Startdato (lørdag) i formatet "YYYY-MM-DD"
   - endDate:   Slutdato (lørdag) i formatet "YYYY-MM-DD"
   - type:      "booked" (booket) eller "member" (reserveret for medlemmer)
   - note:      Valgfri note (vises ikke offentligt, kun til intern brug)

   EKSEMPEL:
   { startDate: "2026-03-07", endDate: "2026-03-14", type: "booked", note: "Familien Hansen" }

   ========================================================================== */

const BOOKINGS = [
    // --- Vinter/forår 2026 ---
    { startDate: "2026-02-07", endDate: "2026-02-14", type: "booked", note: "Vinterferie uge 7" },
    { startDate: "2026-02-14", endDate: "2026-02-21", type: "booked", note: "Vinterferie uge 8" },
    { startDate: "2026-03-28", endDate: "2026-04-04", type: "member", note: "Påske - reserveret for medlemmer" },
    { startDate: "2026-04-04", endDate: "2026-04-11", type: "member", note: "Påske - reserveret for medlemmer" },

    // --- Sommer 2026 ---
    { startDate: "2026-07-04", endDate: "2026-07-11", type: "booked", note: "Sommerbooking" },
    { startDate: "2026-07-18", endDate: "2026-07-25", type: "booked", note: "Sommerbooking" },

    // --- Efterår 2026 ---
    { startDate: "2026-10-10", endDate: "2026-10-17", type: "member", note: "Efterårsferie - reserveret" },
];
