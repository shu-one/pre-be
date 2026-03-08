CREATE
EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE accounts
(
    id         UUID PRIMARY KEY         DEFAULT gen_random_uuid(),
    username   VARCHAR(255) NOT NULL UNIQUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT current_timestamp,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT current_timestamp
);

CREATE TABLE account_logins
(
    account_id      UUID PRIMARY KEY REFERENCES accounts (id) ON DELETE CASCADE,
    email           VARCHAR(255) NOT NULL UNIQUE,
    password_digest VARCHAR(255) NOT NULL,
    last_login_at   TIMESTAMP WITH TIME ZONE,
    created_at      TIMESTAMP WITH TIME ZONE DEFAULT current_timestamp,
    updated_at      TIMESTAMP WITH TIME ZONE DEFAULT current_timestamp
);

CREATE INDEX idx_account_logins_email ON account_logins (email);
CREATE INDEX idx_accounts_username ON accounts (username);
