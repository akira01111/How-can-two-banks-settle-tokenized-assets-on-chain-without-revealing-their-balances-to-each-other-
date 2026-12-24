# Corda Evidence

## Review state

Corda 5.2 official documentation review completed on 2026-12-24. See verified findings F-006 to F-008.

## Raw provenance

- `raw/source-pointers.md`: versioned official R3 documentation pointers for Corda 5.2 transaction privacy enhancements, non-validating notary protocol, notaries and transactions.

## Version and retrieval boundary

The first-pass GitHub metadata showed source repository default branches 5.3 and 4.15. Those branches are not used as implementation evidence for the Corda 5.2 findings. Direct Codespaces `curl` downloads returned HTTP 403; official docs pages were reviewed separately in the browser.

No Corda 5.2 source-code or runtime test was completed. No application-level bilateral DvP flow is claimed.
