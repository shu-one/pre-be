CREATE TABLE milestones
(
    id           UUID PRIMARY KEY         DEFAULT gen_random_uuid(),
    goals_id      UUID          NOT NULL REFERENCES goals (id) ON DELETE CASCADE,
    milestone_no INT           NOT NULL,
    title        VARCHAR(255)  NOT NULL,
    description  VARCHAR(8192) NOT NULL,
    status       VARCHAR(32)   NOT NULL,
    created_at   TIMESTAMP WITH TIME ZONE DEFAULT current_timestamp,
    updated_at   TIMESTAMP WITH TIME ZONE DEFAULT current_timestamp,
    deleted_at   TIMESTAMP WITH TIME ZONE,
    UNIQUE (goals_id, milestone_no)
);

CREATE INDEX idx_milestones_goals_id_created_at ON milestones (goals_id, created_at);
CREATE INDEX idx_milestones_goals_id_status_created_at ON milestones (goals_id, status, created_at);
