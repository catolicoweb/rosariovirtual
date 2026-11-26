// ── Flow A/B configuration ────────────────────────────────────────────────
// Two switches, nothing else. Both OFF right now → every user gets v1, so the
// new measurement runs with the current flow until the v2 screens are ready.
//   AB_TEST_ENABLED  — turn on the 50/50 split between v1 and v2.
//   FORCE_FLOW_V2    — ship v2 to 100% of users (set when the redesign is done;
//                      takes precedence over the A/B split).
export const AB_TEST_ENABLED = false
export const FORCE_FLOW_V2 = false

// Per-person bucket, so the same visitor always sees the same flow.
export const FLOW_ASSIGNMENT_KEY = 'rv_flow_assignment'

export type FlowVersion = 'v1' | 'v2'
export type FlowResolution = { version: FlowVersion; persistOnStart: boolean }

function randomBucket(): FlowVersion {
  return Math.random() < 0.5 ? 'v1' : 'v2'
}

function urlFlowOverride(): FlowVersion | null {
  try {
    const q = new URLSearchParams(window.location.search).get('flow')
    if (q === 'v1' || q === 'v2') return q
  } catch { /* noop */ }
  return null
}

// Resolves which flow this session runs. flow_version on every event mirrors it.
// `persistOnStart` is true only for a fresh A/B assignment: we store the bucket
// when the person actually begins a rezo (see persistFlowAssignment), not on a
// bounce. Pure given URL + localStorage + Math.random, so it unit-tests directly.
export function resolveFlow(
  opts: { abEnabled: boolean; forceV2: boolean } = { abEnabled: AB_TEST_ENABLED, forceV2: FORCE_FLOW_V2 },
): FlowResolution {
  // Manual override via URL always wins (QA), and is never persisted.
  const forced = urlFlowOverride()
  if (forced) return { version: forced, persistOnStart: false }

  if (opts.forceV2) return { version: 'v2', persistOnStart: false }

  if (opts.abEnabled) {
    try {
      const stored = window.localStorage.getItem(FLOW_ASSIGNMENT_KEY)
      if (stored === 'v1' || stored === 'v2') return { version: stored, persistOnStart: false }
      // First exposure with storage available: assign now, persist on first start.
      return { version: randomBucket(), persistOnStart: true }
    } catch {
      // localStorage blocked (Instagram/Facebook in-app browser, private mode):
      // random for this session only, nothing to persist.
      return { version: randomBucket(), persistOnStart: false }
    }
  }

  // A/B off and no 100% rollout → everyone stays on v1.
  return { version: 'v1', persistOnStart: false }
}

export function persistFlowAssignment(version: FlowVersion): void {
  try { window.localStorage.setItem(FLOW_ASSIGNMENT_KEY, version) } catch { /* noop */ }
}
