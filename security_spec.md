# Security Spec — MicroTechCorpo MTC OS

## 1. Data Invariants
- Only verified admins (`request.auth.token.email == 'rec.global2@gmail.com' && email_verified == true` or listed in `/admins/{uid}`) may create, update, or delete `/fleet`, `/offers`, `/licenses`, or append `/syncLogs`.
- Public catalog reads (`/fleet`, `/licenses`, published `/offers`, approved/deployed `/venueProjects`) expose zero personal PII.
- Verified authenticated users may submit `/venueProjects` strictly with `status == 'pending'` and `authorId == request.auth.uid`; only admins may approve, reject, or mark projects as deployed.
- All timestamps (`createdAt`, `updatedAt`) are enforced server-side via `request.time`.
- All IDs conform to `^[a-zA-Z0-9_\-]+$` (1..128 chars).

## 2. Adversarial "Dirty Dozen" Scenarios
1. Unauthenticated write to `/fleet/DILLO` -> DENIED.
2. Unverified admin email spoof (`email: rec.global2@gmail.com`, `email_verified: false`) writing `/licenses/F1` -> DENIED.
3. Authenticated non-admin updating `/offers/off-1` -> DENIED.
4. Shadow field injection (`isSuperAdmin: true`) on `/venueProjects/vp-1` -> DENIED via `hasOnly`.
5. Client-forged `createdAt` timestamp on `/offers/off-2` -> DENIED via `== request.time`.
6. Non-admin creating `/venueProjects/vp-2` with `status: 'approved'` -> DENIED.
7. Non-admin reading another user's `/analyses/an-1` -> DENIED.
8. Owner editing `/venueProjects/vp-3` after status left `pending` -> DENIED.
9. Oversized string (> 4000 chars) in `/licenses/F1.termsText` -> DENIED.
10. Invalid document ID containing spaces or path chars -> DENIED via `isValidId`.
11. Mutating immutable `authorId` on `/venueProjects` update -> DENIED.
12. Deleting `/syncLogs/log-1` audit entry -> DENIED.
