-- Lab 03: Production Hybrid Search (pgvector 0.8 + tsvector BM25 + RRF + Tenant ACLs)
-- Run with:
--   psql postgresql://lab:labpass@localhost:5432/aisystems -f lab03_hybrid_rag_rrf.sql

CREATE EXTENSION IF NOT EXISTS vector;

DROP TABLE IF EXISTS rag_chunks;

CREATE TABLE rag_chunks (
  chunk_id    BIGSERIAL PRIMARY KEY,
  tenant_id   TEXT NOT NULL,
  acl_groups  TEXT[] NOT NULL,
  status      TEXT NOT NULL DEFAULT 'active',
  doc_title   TEXT NOT NULL,
  content     TEXT NOT NULL,
  embedding   vector(4) NOT NULL,
  fts         tsvector GENERATED ALWAYS AS (to_tsvector('english', doc_title || ' ' || content)) STORED
);

CREATE INDEX idx_rag_fts ON rag_chunks USING GIN (fts);
CREATE INDEX idx_rag_hnsw ON rag_chunks USING hnsw (embedding vector_cosine_ops) WITH (m = 16, ef_construction = 64);

INSERT INTO rag_chunks (tenant_id, acl_groups, status, doc_title, content, embedding) VALUES
  ('acme', ARRAY['eng', 'oncall'], 'active', 'Webhook Runbook', 'ERR_TLS_13_HANDSHAKE_RESET occurs when upstream cipher suites reject TLS 1.3.', '[0.1, 0.8, 0.2, 0.1]'),
  ('acme', ARRAY['eng'],           'active', 'TLS Primer',      'Transport Layer Security uses certificates and symmetric session keys.',       '[0.2, 0.9, 0.1, 0.0]'),
  ('acme', ARRAY['exec-only'],     'active', 'M&A Draft',       'Confidential acquisition ERR_TLS notes strictly for executives.',              '[0.1, 0.8, 0.2, 0.1]'),
  ('beta', ARRAY['eng'],           'active', 'Beta Secrets',    'Other tenant data that acme must never see regardless of similarity score.',    '[0.1, 0.8, 0.2, 0.1]');

BEGIN;
-- Prevents HNSW post-filtering from returning fewer than top-K results on selective ACL predicates (pgvector >= 0.8.0)
SET LOCAL hnsw.iterative_scan = strict_order;

WITH params AS (
  SELECT
    'acme'::text AS tenant,
    ARRAY['eng']::text[] AS roles,
    websearch_to_tsquery('english', 'ERR_TLS_13_HANDSHAKE_RESET') AS q,
    '[0.1, 0.8, 0.2, 0.1]'::vector(4) AS q_vec
),
dense AS (
  SELECT c.chunk_id, ROW_NUMBER() OVER (ORDER BY c.embedding <=> p.q_vec) AS r_vec
  FROM rag_chunks c, params p
  WHERE c.tenant_id = p.tenant
    AND c.status = 'active'
    AND c.acl_groups && p.roles
  ORDER BY c.embedding <=> p.q_vec
  LIMIT 50
),
sparse AS (
  SELECT c.chunk_id, ROW_NUMBER() OVER (ORDER BY ts_rank_cd(c.fts, p.q) DESC) AS r_bm25
  FROM rag_chunks c, params p
  WHERE c.tenant_id = p.tenant
    AND c.status = 'active'
    AND c.acl_groups && p.roles
    AND c.fts @@ p.q
  ORDER BY ts_rank_cd(c.fts, p.q) DESC
  LIMIT 50
)
SELECT
  rc.chunk_id,
  rc.doc_title,
  d.r_vec,
  s.r_bm25,
  ROUND((COALESCE(1.0 / (60 + d.r_vec), 0) + COALESCE(1.0 / (60 + s.r_bm25), 0))::numeric, 6) AS rrf_score
FROM dense d
FULL OUTER JOIN sparse s ON d.chunk_id = s.chunk_id
JOIN rag_chunks rc ON rc.chunk_id = COALESCE(d.chunk_id, s.chunk_id)
ORDER BY rrf_score DESC
LIMIT 5;
COMMIT;
