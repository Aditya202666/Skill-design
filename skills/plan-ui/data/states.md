# states — the fill-in matrix

A component without its states is incomplete, not minimal. For EVERY
component in the plan, fill this matrix — an empty cell is a finding.
Taxonomy detail: `ui §8` (corpus). Timing/error specifics below are
the operational copy.

## The four groups — every component

| Group | Cells to fill |
|---|---|
| Interaction | default · hover · pressed · focus · selected · disabled · read-only |
| Data | empty · loading · partly-loaded · error · success |
| Extremes | very long · very short · many items · missing fields · other languages/RTL |
| Context | phone · narrow panel · wide screen · 200% zoom · larger-text |

Model states as discriminated union (loading XOR error XOR data),
never booleans — "loading AND error" must be unrepresentable.

## Empty — three different empties, never mixed

| Kind | When | Content |
|---|---|---|
| zero-state | never used the feature | explain what it is + ONE primary CTA |
| no-results | search/filter returned nothing | echo the query + clear/widen action |
| cleared | task finished | positive close, not a void |

"No data" with no explanation or next step = defect.

## Loading — timing decides the treatment

| Latency | Treatment |
|---|---|
| <300ms | show nothing — a flash looks broken |
| 300ms–1s | spinner |
| >1s | skeleton matching final layout (prevents shift) |
| ~5s cap | escalate: progress + timeout + retry |

Button loading: keep label, disable, spinner inside — never hide.

## Error — seven kinds, each its own design

| Kind | Required content |
|---|---|
| network | retry + last-updated time |
| validation | inline at the field, input preserved |
| server | plain cause + retry |
| permission-denied | who CAN do it — not a blank page |
| not-found | where to go next |
| session-expired | return to same place after re-auth |
| destructive-confirm | name EXACTLY what's lost |

Errors are "most often missing, most remembered" — never skip a cell.
