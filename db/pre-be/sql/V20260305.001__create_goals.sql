CREATE TABLE goals
(
    id          UUID PRIMARY KEY         DEFAULT gen_random_uuid(),
    account_id  UUID          NOT NULL REFERENCES accounts (id) ON DELETE CASCADE,
    goal_no     INT           NOT NULL,
    title       VARCHAR(255)  NOT NULL,
    description VARCHAR(2048) NOT NULL,
    status      VARCHAR(32)   NOT NULL,
    created_at  TIMESTAMP WITH TIME ZONE DEFAULT current_timestamp,
    updated_at  TIMESTAMP WITH TIME ZONE DEFAULT current_timestamp,
    deleted_at  TIMESTAMP WITH TIME ZONE,
    UNIQUE (account_id, goal_no)
);

CREATE INDEX idx_goals_account_id_created_at ON goals (account_id, created_at);
CREATE INDEX idx_goals_account_id_status_created_at ON goals (account_id, status, created_at);
