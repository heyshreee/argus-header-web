# release-documentation Specification

## Purpose

Keep the public website aligned with published Argus Header releases and help visitors review saved reports locally.

## Requirements

### Requirement: Published release information
The website SHALL identify the newest published CLI version consistently and preserve the origin of historical reports.

#### Scenario: Reader checks a release
- **WHEN** a reader visits installation and release history
- **THEN** both identify 1.2.0 and history includes 0.9.0 through 1.2.0 as published

### Requirement: Offline review guide
The website SHALL explain local dashboard review, configuration validation and gated comparisons.

#### Scenario: Reader follows the homepage link
- **WHEN** a reader chooses saved report review
- **THEN** the examples page explains how to open, filter, compare and download local results without uploading reports to the website
