import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parseLogs } from './logParser.ts'

test('parseLogs turns a crash log into a timeline with severity', () => {
  const { events, severity } = parseLogs([
    '2026-10-01T10:00:00Z INFO player started',
    '',
    '2026-10-01T10:00:05Z ERROR failed to fetch playlist: net::ERR_CONNECTION_REFUSED',
    '2026-10-01T10:00:09Z FATAL unrecoverable player crash',
  ].join('\n'))

  assert.equal(events.length, 3)
  assert.deepEqual(
    events.map(e => [e.timestamp, e.level, e.category]),
    [
      ['2026-10-01T10:00:00Z', 'INFO', 'UNKNOWN'],
      ['2026-10-01T10:00:05Z', 'ERROR', 'NETWORK_FAILURE'],
      ['2026-10-01T10:00:09Z', 'FATAL', 'PLAYER_CRASH'],
    ],
  )
  assert.equal(severity, 'CRITICAL')
})
