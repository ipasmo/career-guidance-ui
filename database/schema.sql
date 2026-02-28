-- ============================================================
-- Career Guidance Platform — Complete Database Schema
-- RDBMS: PostgreSQL 15+
-- Created: 2025
-- ============================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- 1. ROLES
-- ============================================================
CREATE TABLE roles (
    id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name         VARCHAR(50) UNIQUE NOT NULL,  -- student, parent, counselor, employer, admin, super_admin
    description  TEXT,
    permissions  JSONB NOT NULL DEFAULT '[]',
    created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 2. USERS
-- ============================================================
CREATE TABLE users (
    id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    role_id           UUID NOT NULL REFERENCES roles(id),
    name              VARCHAR(150) NOT NULL,
    email             VARCHAR(255) UNIQUE NOT NULL,
    phone             VARCHAR(20),
    password_hash     VARCHAR(255),
    avatar_url        TEXT,
    bio               TEXT,
    city              VARCHAR(100),
    state             VARCHAR(100),
    country           VARCHAR(100) DEFAULT 'India',
    language          VARCHAR(10) DEFAULT 'en',
    plan              VARCHAR(20) NOT NULL DEFAULT 'free',  -- free, basic, pro, premium
    email_verified    BOOLEAN NOT NULL DEFAULT FALSE,
    is_active         BOOLEAN NOT NULL DEFAULT TRUE,
    is_suspended      BOOLEAN NOT NULL DEFAULT FALSE,
    last_login_at     TIMESTAMPTZ,
    created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    deleted_at        TIMESTAMPTZ   -- soft delete
);

CREATE INDEX idx_users_email       ON users(email)   WHERE deleted_at IS NULL;
CREATE INDEX idx_users_role_id     ON users(role_id) WHERE deleted_at IS NULL;
CREATE INDEX idx_users_plan        ON users(plan);

-- ============================================================
-- 3. STUDENT PROFILES
-- ============================================================
CREATE TABLE student_profiles (
    id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id      UUID UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    grade        VARCHAR(20),               -- 10th, 11th, 12th, UG, PG
    board        VARCHAR(30),               -- CBSE, ICSE, State Board, IB
    school_name  VARCHAR(255),
    stream_id    UUID,                      -- FK added after streams table
    -- Subject marks (%) from last exam
    marks        JSONB NOT NULL DEFAULT '{}',  -- {maths:85, science:78, english:90, ...}
    interests    TEXT[] NOT NULL DEFAULT '{}',
    goals        TEXT,
    achievements TEXT[] NOT NULL DEFAULT '{}',
    budget       NUMERIC(12,2),
    preferred_location VARCHAR(100),
    created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 4. PARENT PROFILES
-- ============================================================
CREATE TABLE parent_profiles (
    id             UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id        UUID UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    occupation     VARCHAR(100),
    annual_income  NUMERIC(14,2),
    created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE parent_student_links (
    parent_id   UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    student_id  UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    relation    VARCHAR(30) NOT NULL DEFAULT 'parent',  -- parent, guardian
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (parent_id, student_id)
);

-- ============================================================
-- 5. COUNSELOR PROFILES
-- ============================================================
CREATE TABLE counselor_profiles (
    id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id           UUID UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    specializations   TEXT[] NOT NULL DEFAULT '{}',
    years_experience  SMALLINT,
    certifications    TEXT[] NOT NULL DEFAULT '{}',
    max_students      SMALLINT DEFAULT 30,
    hourly_rate       NUMERIC(8,2),
    rating            NUMERIC(3,2),
    total_sessions    INT NOT NULL DEFAULT 0,
    is_available      BOOLEAN NOT NULL DEFAULT TRUE,
    created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 6. EMPLOYER PROFILES
-- ============================================================
CREATE TABLE employer_profiles (
    id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id           UUID UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    company_name      VARCHAR(255) NOT NULL,
    company_logo_url  TEXT,
    industry          VARCHAR(100),
    company_size      VARCHAR(50),   -- startup, sme, large, mnc
    website           TEXT,
    about             TEXT,
    verified          BOOLEAN NOT NULL DEFAULT FALSE,
    created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 7. STREAMS (10th → 11th/12th selection)
-- ============================================================
CREATE TABLE streams (
    id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name          VARCHAR(100) UNIQUE NOT NULL,  -- PCM, PCB, Commerce+Maths, Arts, etc.
    code          VARCHAR(20) UNIQUE NOT NULL,
    description   TEXT,
    icon          VARCHAR(10),
    eligible_from_grade SMALLINT NOT NULL DEFAULT 11,
    is_active     BOOLEAN NOT NULL DEFAULT TRUE,
    sort_order    SMALLINT NOT NULL DEFAULT 0,
    created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 8. SUBJECTS
-- ============================================================
CREATE TABLE subjects (
    id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name        VARCHAR(100) NOT NULL,
    code        VARCHAR(20),
    category    VARCHAR(50),   -- Science, Maths, Commerce, Languages, Vocational
    is_core     BOOLEAN NOT NULL DEFAULT FALSE,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 9. STREAM ↔ SUBJECT MAPPING
-- ============================================================
CREATE TABLE stream_subject_mapping (
    stream_id    UUID NOT NULL REFERENCES streams(id) ON DELETE CASCADE,
    subject_id   UUID NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
    is_mandatory BOOLEAN NOT NULL DEFAULT TRUE,
    PRIMARY KEY (stream_id, subject_id)
);

-- Add FK for student_profiles.stream_id
ALTER TABLE student_profiles ADD CONSTRAINT fk_student_stream
    FOREIGN KEY (stream_id) REFERENCES streams(id) ON DELETE SET NULL;

-- ============================================================
-- 10. DEGREES (UG programs)
-- ============================================================
CREATE TABLE degrees (
    id               UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name             VARCHAR(150) UNIQUE NOT NULL,  -- B.Tech, MBBS, B.Com, BA, etc.
    code             VARCHAR(30),
    category         VARCHAR(50),   -- Engineering, Medical, Commerce, Arts, Law
    duration_years   NUMERIC(3,1) NOT NULL,
    description      TEXT,
    avg_fees_min     NUMERIC(12,2),
    avg_fees_max     NUMERIC(12,2),
    is_active        BOOLEAN NOT NULL DEFAULT TRUE,
    created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 11. SPECIALIZATIONS
-- ============================================================
CREATE TABLE specializations (
    id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    degree_id   UUID NOT NULL REFERENCES degrees(id) ON DELETE CASCADE,
    name        VARCHAR(150) NOT NULL,
    description TEXT,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (degree_id, name)
);

-- ============================================================
-- 12. DEGREE ↔ STREAM ELIGIBILITY
-- ============================================================
CREATE TABLE degree_stream_eligibility (
    degree_id           UUID NOT NULL REFERENCES degrees(id) ON DELETE CASCADE,
    stream_id           UUID NOT NULL REFERENCES streams(id) ON DELETE CASCADE,
    min_percentage      NUMERIC(5,2),
    notes               TEXT,
    PRIMARY KEY (degree_id, stream_id)
);

-- ============================================================
-- 13. POSTGRADUATE PROGRAMS
-- ============================================================
CREATE TABLE postgraduate_programs (
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name                VARCHAR(150) UNIQUE NOT NULL,  -- MBA, M.Tech, MA, M.Sc
    code                VARCHAR(30),
    category            VARCHAR(50),
    duration_years      NUMERIC(3,1) NOT NULL,
    description         TEXT,
    eligible_ug_degrees UUID[] NOT NULL DEFAULT '{}',
    avg_fees_min        NUMERIC(12,2),
    avg_fees_max        NUMERIC(12,2),
    is_active           BOOLEAN NOT NULL DEFAULT TRUE,
    created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 14. PHD PROGRAMS
-- ============================================================
CREATE TABLE phd_programs (
    id                   UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    field                VARCHAR(150) NOT NULL,
    description          TEXT,
    eligible_pg_programs UUID[] NOT NULL DEFAULT '{}',
    duration_years_min   SMALLINT DEFAULT 3,
    duration_years_max   SMALLINT DEFAULT 6,
    funding_available    BOOLEAN NOT NULL DEFAULT FALSE,
    avg_stipend          NUMERIC(10,2),
    is_active            BOOLEAN NOT NULL DEFAULT TRUE,
    created_at           TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 15. CAREERS
-- ============================================================
CREATE TABLE careers (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title           VARCHAR(150) UNIQUE NOT NULL,
    slug            VARCHAR(150) UNIQUE NOT NULL,
    field           VARCHAR(100),  -- Engineering, Medical, Business, Design, Law
    description     TEXT,
    avg_salary_min  NUMERIC(12,2),
    avg_salary_max  NUMERIC(12,2),
    demand          VARCHAR(30),   -- Very High, High, Moderate, Low
    growth_rate     NUMERIC(5,2),  -- % per year
    personality_fit JSONB NOT NULL DEFAULT '{}',   -- {INTJ:90, ENTJ:85, ...}
    skill_weights   JSONB NOT NULL DEFAULT '{}',   -- {analytical:0.3, communication:0.2}
    top_companies   TEXT[] NOT NULL DEFAULT '{}',
    work_environment VARCHAR(50),  -- office, remote, field, hybrid
    is_featured     BOOLEAN NOT NULL DEFAULT FALSE,
    is_active       BOOLEAN NOT NULL DEFAULT TRUE,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_careers_field  ON careers(field);
CREATE INDEX idx_careers_demand ON careers(demand);

-- ============================================================
-- 16. CAREER ↔ DEGREE MAPPING
-- ============================================================
CREATE TABLE career_degree_mapping (
    career_id   UUID NOT NULL REFERENCES careers(id) ON DELETE CASCADE,
    degree_id   UUID NOT NULL REFERENCES degrees(id) ON DELETE CASCADE,
    is_primary  BOOLEAN NOT NULL DEFAULT FALSE,
    notes       TEXT,
    PRIMARY KEY (career_id, degree_id)
);

-- ============================================================
-- 17. ENTRANCE EXAMS
-- ============================================================
CREATE TABLE entrance_exams (
    id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name          VARCHAR(100) UNIQUE NOT NULL,  -- JEE Main, NEET, CAT
    short_name    VARCHAR(30),
    field         VARCHAR(50),    -- Engineering, Medical, Management, Law
    level         VARCHAR(30),    -- National, State
    conducting_body TEXT,
    description   TEXT,
    eligibility   TEXT,
    exam_date     DATE,
    reg_open_date DATE,
    reg_close_date DATE,
    mode          VARCHAR(20),    -- Online, Offline, Hybrid
    frequency     VARCHAR(30),    -- Annual, Biannual
    official_url  TEXT,
    is_active     BOOLEAN NOT NULL DEFAULT TRUE,
    created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 18. INSTITUTIONS
-- ============================================================
CREATE TABLE institutions (
    id               UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name             VARCHAR(255) UNIQUE NOT NULL,
    short_name       VARCHAR(50),
    type             VARCHAR(50),  -- IIT, NIT, IIIT, Private, Government, Deemed
    location         VARCHAR(150),
    state            VARCHAR(100),
    website          TEXT,
    logo_url         TEXT,
    nirf_rank        SMALLINT,
    naac_grade       VARCHAR(5),
    avg_fees_min     NUMERIC(12,2),
    avg_fees_max     NUMERIC(12,2),
    placement_rate   NUMERIC(5,2),
    avg_placement_package NUMERIC(12,2),
    total_students   INT,
    established_year SMALLINT,
    about            TEXT,
    contact_email    TEXT,
    contact_phone    VARCHAR(20),
    is_active        BOOLEAN NOT NULL DEFAULT TRUE,
    created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_institutions_type  ON institutions(type);
CREATE INDEX idx_institutions_state ON institutions(state);
CREATE INDEX idx_institutions_nirf  ON institutions(nirf_rank);

-- ============================================================
-- 19. PSYCHOMETRIC TESTS (Assessment Templates)
-- ============================================================
CREATE TABLE psychometric_tests (
    id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title         VARCHAR(150) NOT NULL,
    type          VARCHAR(50) NOT NULL,  -- psychometric, aptitude, interest
    description   TEXT,
    instructions  TEXT,
    time_limit    SMALLINT,  -- seconds
    questions     JSONB NOT NULL DEFAULT '[]',
    scoring_rules JSONB NOT NULL DEFAULT '{}',
    version       SMALLINT NOT NULL DEFAULT 1,
    is_active     BOOLEAN NOT NULL DEFAULT TRUE,
    created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 20. TEST RESULTS
-- ============================================================
CREATE TABLE test_results (
    id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id           UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    test_id           UUID NOT NULL REFERENCES psychometric_tests(id),
    answers           JSONB NOT NULL DEFAULT '{}',
    scores            JSONB NOT NULL DEFAULT '{}',    -- {overall:82, section1:78, ...}
    personality_type  VARCHAR(10),                    -- MBTI type
    holland_code      VARCHAR(6),                     -- RIASEC
    top_careers       UUID[] NOT NULL DEFAULT '{}',
    top_streams       UUID[] NOT NULL DEFAULT '{}',
    completed_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    time_taken        INT,  -- seconds
    created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_test_results_user ON test_results(user_id);

-- ============================================================
-- 21. SKILL TAGS
-- ============================================================
CREATE TABLE skill_tags (
    id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name        VARCHAR(100) UNIQUE NOT NULL,
    category    VARCHAR(50),   -- Technical, Soft, Academic, Cognitive
    description TEXT,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 22. CAREER ↔ SKILL MAPPING
-- ============================================================
CREATE TABLE career_skill_mapping (
    career_id   UUID NOT NULL REFERENCES careers(id) ON DELETE CASCADE,
    skill_id    UUID NOT NULL REFERENCES skill_tags(id) ON DELETE CASCADE,
    weight      NUMERIC(3,2) NOT NULL DEFAULT 0.5,  -- 0.0 to 1.0
    level       VARCHAR(20) DEFAULT 'intermediate',  -- beginner, intermediate, advanced, expert
    PRIMARY KEY (career_id, skill_id)
);

-- ============================================================
-- 23. STUDENT SKILL PROGRESS
-- ============================================================
CREATE TABLE student_skill_progress (
    id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id      UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    skill_id     UUID NOT NULL REFERENCES skill_tags(id),
    current_level NUMERIC(5,2) NOT NULL DEFAULT 0,  -- 0–100
    target_level  NUMERIC(5,2) NOT NULL DEFAULT 80,
    notes        TEXT,
    updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (user_id, skill_id)
);

-- ============================================================
-- 24. ROADMAP PATHS
-- ============================================================
CREATE TABLE roadmap_paths (
    id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id       UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title         VARCHAR(255) NOT NULL,
    target_career UUID REFERENCES careers(id),
    stream_id     UUID REFERENCES streams(id),
    degree_id     UUID REFERENCES degrees(id),
    pg_program_id UUID REFERENCES postgraduate_programs(id),
    steps         JSONB NOT NULL DEFAULT '[]',  -- [{phase, label, status, target_date}]
    is_ai_generated BOOLEAN NOT NULL DEFAULT FALSE,
    is_active     BOOLEAN NOT NULL DEFAULT TRUE,
    created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_roadmap_user ON roadmap_paths(user_id);

-- ============================================================
-- 25. COUNSELOR SESSIONS
-- ============================================================
CREATE TABLE counselor_sessions (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    counselor_id    UUID NOT NULL REFERENCES users(id),
    student_id      UUID NOT NULL REFERENCES users(id),
    topic           VARCHAR(255),
    session_type    VARCHAR(20) DEFAULT 'video',  -- video, phone, inperson, chat
    scheduled_at    TIMESTAMPTZ NOT NULL,
    duration_min    SMALLINT NOT NULL DEFAULT 30,
    status          VARCHAR(20) NOT NULL DEFAULT 'scheduled',  -- scheduled, ongoing, completed, cancelled, no_show
    meeting_url     TEXT,
    notes           TEXT,
    counselor_rating NUMERIC(2,1),  -- 1.0–5.0
    student_rating   NUMERIC(2,1),
    recording_url   TEXT,
    cancelled_reason TEXT,
    completed_at    TIMESTAMPTZ,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_sessions_counselor ON counselor_sessions(counselor_id);
CREATE INDEX idx_sessions_student   ON counselor_sessions(student_id);
CREATE INDEX idx_sessions_scheduled ON counselor_sessions(scheduled_at);

-- ============================================================
-- 26. JOB LISTINGS
-- ============================================================
CREATE TABLE job_listings (
    id               UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    employer_id      UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title            VARCHAR(255) NOT NULL,
    job_type         VARCHAR(30) NOT NULL,  -- full_time, part_time, internship, contract
    department       VARCHAR(100),
    location         VARCHAR(150),
    work_mode        VARCHAR(20) DEFAULT 'hybrid',  -- onsite, remote, hybrid
    salary_min       NUMERIC(12,2),
    salary_max       NUMERIC(12,2),
    stipend          NUMERIC(10,2),  -- for internships
    duration         VARCHAR(50),    -- for internships
    description      TEXT,
    requirements     TEXT,
    required_skills  TEXT[] NOT NULL DEFAULT '{}',
    required_degree  UUID REFERENCES degrees(id),
    min_cgpa         NUMERIC(4,2),
    application_deadline DATE,
    max_applicants   INT,
    status           VARCHAR(20) NOT NULL DEFAULT 'active',  -- draft, active, paused, closed
    views            INT NOT NULL DEFAULT 0,
    posted_at        TIMESTAMPTZ,
    created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    deleted_at       TIMESTAMPTZ
);

CREATE INDEX idx_jobs_employer ON job_listings(employer_id);
CREATE INDEX idx_jobs_status   ON job_listings(status) WHERE deleted_at IS NULL;

-- ============================================================
-- 27. JOB APPLICATIONS
-- ============================================================
CREATE TABLE job_applications (
    id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    job_id        UUID NOT NULL REFERENCES job_listings(id) ON DELETE CASCADE,
    student_id    UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    cover_letter  TEXT,
    resume_url    TEXT,
    ai_match_score NUMERIC(5,2),  -- 0–100 calculated by AI
    status        VARCHAR(30) NOT NULL DEFAULT 'applied',  -- applied, shortlisted, interview, selected, rejected, withdrawn
    employer_notes TEXT,
    applied_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (job_id, student_id)
);

CREATE INDEX idx_applications_job     ON job_applications(job_id);
CREATE INDEX idx_applications_student ON job_applications(student_id);

-- ============================================================
-- 28. SAVED ITEMS
-- ============================================================
CREATE TABLE saved_items (
    id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id     UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    item_type   VARCHAR(30) NOT NULL,  -- career, institution, job, exam
    item_id     UUID NOT NULL,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (user_id, item_type, item_id)
);

-- ============================================================
-- 29. NOTIFICATIONS
-- ============================================================
CREATE TABLE notifications (
    id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id     UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title       VARCHAR(255) NOT NULL,
    message     TEXT,
    type        VARCHAR(30) NOT NULL DEFAULT 'info',  -- info, success, warning, error
    category    VARCHAR(50),  -- session, assessment, application, system
    is_read     BOOLEAN NOT NULL DEFAULT FALSE,
    action_url  TEXT,
    metadata    JSONB,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_notifications_user   ON notifications(user_id) WHERE is_read = FALSE;

-- ============================================================
-- 30. AUDIT LOG
-- ============================================================
CREATE TABLE audit_log (
    id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id     UUID REFERENCES users(id),
    action      VARCHAR(100) NOT NULL,
    entity_type VARCHAR(50),
    entity_id   UUID,
    old_value   JSONB,
    new_value   JSONB,
    ip_address  INET,
    user_agent  TEXT,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_audit_user   ON audit_log(user_id);
CREATE INDEX idx_audit_entity ON audit_log(entity_type, entity_id);

-- ============================================================
-- SEED: DEFAULT ROLES
-- ============================================================
INSERT INTO roles (name, description, permissions) VALUES
('super_admin',  'Super Administrator — full platform access',   '["*"]'),
('admin',        'Platform Administrator',                        '["users.manage","content.manage","analytics.view","settings.manage"]'),
('counselor',    'Career Counselor',                              '["students.view","sessions.manage","reports.view"]'),
('student',      'Student User',                                  '["profile.manage","assessment.take","roadmap.view","career.explore"]'),
('parent',       'Parent / Guardian',                             '["child.progress.view","sessions.view"]'),
('employer',     'Employer / Company',                            '["jobs.manage","applications.review","internships.manage"]');

-- ============================================================
-- SEED: DEFAULT STREAMS
-- ============================================================
INSERT INTO streams (name, code, description, icon, sort_order) VALUES
('Science (PCM)',        'PCM',       'Physics, Chemistry, Mathematics',           '⚗️', 1),
('Science (PCB)',        'PCB',       'Physics, Chemistry, Biology',               '🧬', 2),
('Science (PCMB)',       'PCMB',      'Physics, Chemistry, Maths & Biology',       '🔬', 3),
('Science + CS',         'PCM-CS',    'PCM with Computer Science',                 '💻', 4),
('Commerce + Maths',     'COM-M',     'Accountancy, Economics, Business Maths',    '📈', 5),
('Commerce + IP',        'COM-IP',    'Commerce with Informatics Practices',       '📊', 6),
('Humanities + Psy',     'HUM-PSY',   'History, Geography, Psychology, Sociology', '🎭', 7),
('Humanities + Eco',     'HUM-ECO',   'History, Political Science, Economics',     '⚖️', 8),
('Vocational IT',        'VOC-IT',    'IT, Web and Software Vocation',             '🖥️', 9),
('Vocational Media',     'VOC-MEDIA', 'Mass Media, Journalism, Photography',       '🎬', 10);

-- ============================================================
-- End of Schema
-- ============================================================
