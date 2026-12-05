# continuum-gate-demo

A small sample repository that runs the
[CONTINUUM Verification Gate](https://github.com/number7even/continuum-gate-action) on its
pull requests. It exists to show the action working in a repository other than the one it
was built in.

The code is a single `slug()` function with two tests. The workflow in
`.github/workflows/ci.yml` runs the tests, then runs the gate, which reads the pull
request's description and the test results and posts its verdict as a comment.
