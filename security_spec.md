# Security Specification & Threat Model (Firebase integration)

This specification defines the security rules and data invariants for our database structure to protect it from identity spoofing, state shortcuts, and resource poisoning.

## 1. Data Invariants

1. **User Ownership**: Every profile under `users/{userId}` belongs strictly to the authenticated user with `uid == userId`. No user except a verified Admin is allowed to read or write metadata profiles of any other user.
2. **Order Constraints**: An Order has a strict workflow state (UNPAID -> PAID -> PROCESSING -> DEVELOPMENT -> COMPLETED) and can only be accessed/modified by its creator (`userId`) or an administrator.
3. **Immutability of Key Fields**:
   - `id` and `userId` are immutable once an order is created.
   - Initial timestamps (`createdAt`) must exactly equal the server timestamp of creation.
4. **Admins List**: Administrative operations are secure and looked up via the `/admins/{adminId}` path where the key `adminId` equals the user's UID.

---

## 2. The "Dirty Dozen" Threat Vectors (Payloads)

The following payloads attempt to break the laws of access, identity boundary, and integrity. Our system is designed to reject all of them:

1. **Self-Appointed Administrator Profiling**: Attempting to create user record under `users/attacker-uid` with `"role": "admin"`.
2. **Cross-User Account Poisoning**: Attacker `uid_malicious` attempting to write layout structures under `users/victim_uid`.
3. **Admin Verification Spoofing**: Attempting to bypass checks using a false email verification block or fabricated custom admin claim.
4. **Order State Shortcutting**: Patching status direct from `UNPAID` to `COMPLETED` violating state guidelines.
5. **Unauthorized Multi-Order Ingestion**: Client writing invoices with other partners' `userId` variables.
6. **Malicious ID Injection**: Forcing junk path variable identifiers (e.g. `users/some-very-long-string-over-1000-chars-here`) causing Denial of Wallet.
7. **Cross-User Invoice Exfiltration**: Attacker trying to list or read invoices (`orders/{orderId}`) that belong to another client user.
8. **Immutability Breach**: Customer trying to change the `userId` field of an existing `INV-6285` order.
9. **Fake Timestamp Injection**: Customer trying to forge a backdated `createdAt` timestamp on an order.
10. **Admin State Bypass**: Non-admin attempting to manually edit milestones tracking variables or update progress ticks in `orders/{orderId}`.
11. **Excessive Key Injection (Shadow Fields)**: Attacker trying to inject `isVerifiedPartner: true` into the orders collection.
12. **Null-Auth Write Access**: An unauthenticated consumer attempting to read or write any configuration or order profile.

---

## 3. Test Configuration (firestore.rules.test.ts mockup)

We assert that any automated testing harness will receive `PERMISSION_DENIED` when injecting any of the above.
