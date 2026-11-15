# log processor

Reads `app.log` in batches, upper-cases each line, and appends the results to
`processed.log`. A checkpoint file tracks how far it got so restarts resume
instead of starting over. `processed.log` is consumed downstream by the
nightly report generator.
