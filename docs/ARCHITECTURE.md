# How Mumbai Bookies works

A website for a Sunday reading community in Mumbai. Readers sign up, get a library-card style **reader pass** with an accession ID like `MUM-SU-0A4F`, and the organisers run a notice ticker and member list from a private admin page.

This is an unofficial project, inspired by [Mumbai Bookies](https://bookiesindia.org/).

## The big picture

```mermaid
flowchart TD
    Reader([Reader])
    Librarian([Librarian / admin])

    subgraph Vercel["Vercel: React client"]
        Site["Home page<br/>App.jsx"]
        Onboard["Sign up / sign in<br/>UnifiedOnboardingModal.jsx"]
        Passport["Passport drawer<br/>DigitalPassportDrawer.jsx"]
        Machine["Library card machine<br/>LibraryCardMachine.jsx"]
        Admin["Admin portal<br/>AdminPortal.jsx (/admin)"]
    end

    subgraph Render["Render: Express API"]
        Guard["Security layer<br/>helmet, CORS, rate limits, 10 KB body cap"]
        ReqUser["requireUser<br/>verifies the login token"]
        ReqAdmin["requireAdmin<br/>token + confirmed email + ADMIN_EMAILS"]
        PassRoutes["Pass routes<br/>unifiedPasses.js"]
        Demo["Demo stamp<br/>demoPasses.js"]
        AdminRoutes["Notice and member routes<br/>admin.js"]
        Engine["Accession engine<br/>accessionEngine.js"]
    end

    Supabase[("Supabase Auth<br/>logins and tokens")]
    Mongo[("MongoDB Atlas<br/>readerpasses, notices")]

    Reader --> Site
    Site --> Onboard
    Site --> Passport
    Site --> Machine
    Librarian --> Admin

    Onboard -- "sign up / sign in" --> Supabase
    Supabase -- "access token" --> Onboard

    Passport -- "GET /api/passes/me + token" --> Guard
    Onboard -- "POST /api/passes/unified + token" --> Guard
    Machine -- "POST /api/passes (no login)" --> Guard
    Admin -- "/api/admin/* + token" --> Guard

    Guard --> ReqUser --> PassRoutes
    Guard --> Demo
    Guard --> ReqAdmin --> AdminRoutes

    ReqUser -- "who owns this token?" --> Supabase
    ReqAdmin -- "who owns this token?" --> Supabase

    PassRoutes --> Engine
    Demo --> Engine
    PassRoutes --> Mongo
    Demo --> Mongo
    AdminRoutes --> Mongo
    Engine -- "is this ID free?" --> Mongo
```

The browser only ever talks to Supabase for logging in and to the Express API for everything else. The API never trusts the browser about who someone is: it asks Supabase.

## Signing up and getting a pass

```mermaid
sequenceDiagram
    actor R as Reader
    participant C as React client
    participant S as Supabase Auth
    participant A as Express API
    participant M as MongoDB

    R->>C: Fill in name, phone, email, password
    C->>S: signUp (name and phone saved with the account)
    S-->>R: Confirmation email
    R->>S: Clicks the link (email now confirmed)
    R->>C: Signs in
    C->>S: signInWithPassword
    S-->>C: Access token
    C->>A: GET /api/passes/me (Bearer token)
    A->>S: Whose token is this?
    S-->>A: user id, email, confirmed
    A->>M: Find pass for that user id
    M-->>A: Nothing yet
    A-->>C: 404
    C->>A: POST /api/passes/unified (Bearer token, name, phone)
    A->>M: Create pass with a free accession ID
    A-->>C: Your pass, e.g. MUM-SU-0A4F
```

Your identity (id and email) comes only from the verified token. Anything in the request body that claims to be an id or email is ignored.

## What each part does

| Part | File | Job |
|---|---|---|
| Home page | `client/src/App.jsx` | Lays out the illustrated street scene, holds the login state, loads your pass |
| Sign up / in | `UnifiedOnboardingModal.jsx` | Register, sign in, forgot and reset password in one modal |
| Passport | `DigitalPassportDrawer.jsx` | Shows your pass |
| Card machine | `LibraryCardMachine.jsx` | A playful, no-login stamp that issues a demo pass |
| Admin portal | `AdminPortal.jsx` | Notice ticker, member search, reassigning accession IDs |
| Supabase client | `client/src/lib/supabase.js` | Browser login, using the public anon key |
| API entry | `server/src/server.js`, `app.js` | Starts the server, wires up security and routes |
| Login check | `middleware/requireUser.js` | Turns a token into a verified user, or rejects the request |
| Admin check | `middleware/requireAdmin.js` | Same, plus the email must be in `ADMIN_EMAILS` |
| Pass routes | `routes/unifiedPasses.js` | Create or fetch the signed-in reader's own pass |
| Demo stamp | `routes/demoPasses.js` | The open card-machine endpoint, rate limited |
| Admin routes | `routes/admin.js` | Public notice, plus admin notice and member management |
| Accession engine | `utils/accessionEngine.js` | Makes unique IDs, keeps the first 50 Sunday IDs reserved |
| Models | `models/ReaderPass.js`, `Notice.js` | The two MongoDB collections |

## Accession IDs

`CITY-DAY-HEX4`, for example `MUM-SU-0A4F`.

- City is one of seven codes, day is `SU` or `SA`.
- The last four characters are a random hex number, checked against the database so none repeats.
- Sunday numbers up to `0x32` are reserved for founding members.
- `MUM-SA-5777` is the VIP pass. It goes to the email listed in `VIP_EMAILS`, never to a name someone types.

## Who can do what

| Action | Needs login | Needs admin |
|---|---|---|
| Read the home page and notice ticker | No | No |
| Stamp a demo pass at the card machine | No (20 per hour per address) | No |
| Create or read your own pass | Yes, with a confirmed email | No |
| Read other people's passes | Never | Admin member search only |
| Edit the ticker, search members, reassign IDs | Yes | Yes |

## Security choices

- **Token, not trust.** The server verifies the Supabase token on every protected request.
- **Confirmed email.** Required for passes and for admin, so nobody can sign up with someone else's address and inherit their access.
- **Input checks.** Every field is a string of limited length before it gets near MongoDB, which stops operator injection such as `{"$ne": null}`.
- **Limits.** Rate limits, a 10 KB body cap, `helmet` headers, and generic error messages.
- **Secrets.** The Supabase service-role key and Mongo URL live only on the server. The client has the public anon key only. See `server/.env.example` and `client/.env.example`.

## Run it yourself

```bash
cd server && npm install && npm test    # 14 tests, no database needed
cd ../client && npm install && npm run dev
```

Copy the two `.env.example` files to `.env` and fill them in to run the API and sign-in for real.

## Not wired up

`AuthModal.jsx`, `TheBookshelf.jsx` and `ArchitecturalFrame.jsx` (and `StorybookIllustrations.jsx`, which only it uses) are not imported by the running app.
